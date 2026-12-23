import http from 'node:http';
import fs from 'node:fs/promises';
const port = Number(process.env.PORT || 3000);
const host = '127.0.0.1';
const origins = new Set([ 'http://localhost:'+port, 'http://127.0.0.1:'+port ]);
const voices = new Set(['marin','halo','vesper','willow','stone','gleam','meridian']);
const send = (res, status, body, type='application/json') => {res.writeHead(status, {'Content-Type':type, 'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(type==='application/json'?JSON.stringify(body):body);};
async function body(req){let chunks=[],size=0;for await(const chunk of req){size+=chunk.length;if(size>65536)throw Error('Request too large');chunks.push(chunk);}return JSON.parse(Buffer.concat(chunks).toString());}
const server=http.createServer(async(req,res)=>{
  try{
    if(req.method==='GET' && req.url==='/') return send(res,200,await fs.readFile(new URL('./index.html',import.meta.url)),'text/html; charset=utf-8');
    if(req.method==='GET' && req.url==='/avatar.jpg'){try{return send(res,200,await fs.readFile(new URL('./avatar.jpg',import.meta.url)),'image/jpeg');}catch{return send(res,404,{error:'No portrait installed'});}}
    if(req.method==='GET' && req.url==='/api/status') return send(res,200,{configured:!!process.env.OPENAI_API_KEY});
    if(req.method!=='POST'||req.url!=='/api/session')return send(res,404,{error:'Not found'});
    if(!origins.has(req.headers.origin)) return send(res,403,{error:'Invalid origin'});
    if(!process.env.OPENAI_API_KEY) return send(res,503,{error:'Set OPENAI_API_KEY on the local server first.'});
    let data;try{data=await body(req);}catch{return send(res,400,{error:'Invalid request'});}
    if(typeof data.sdp!=='string'||!data.sdp.startsWith('v=0'))return send(res,400,{error:'SDP offer required'});
    const voice=voices.has(data.voice)?data.voice:'marin';
    const lesson=data.mode==='lesson'?'Run a short interactive B1 English lesson on present perfect versus past simple. Ask one question at a time; elicit and correct before explaining.':'Have natural conversation in English at the learner’s level. Offer brief corrections at appropriate moments, without disrupting their flow.';
    const upstream=await fetch('https://api.openai.com/v1/live/sessions',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({session:{model:'gpt-live-1.2',store:false,speech_eagerness:'medium',audio:{output:{voice}},instructions:'You are an approachable AI English tutor. Speak naturally and clearly, leave space for the learner to finish, adapt to their ability and never pretend to be human. '+lesson},transport:{type:'webrtc',sdp:data.sdp}}),signal:AbortSignal.timeout(25000)});
    if(!upstream.ok){await upstream.body?.cancel(); return send(res,upstream.status,{error:'Voice connection rejected by OpenAI (HTTP '+upstream.status+'). Check API access and billing.'});}
    const result=await upstream.json();
    if(typeof result.transport?.sdp!=='string')return send(res,502,{error:'No WebRTC answer received'});
    return send(res,201,{session:{id:result.session?.id},transport:{sdp:result.transport.sdp}});
  }catch(e){if(!res.headersSent)send(res,500,{error:'Local server could not complete the request'});}
});
server.listen(port,host,()=>console.log('Teacher App: http://localhost:'+port));