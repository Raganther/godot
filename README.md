# Teacher App

A voice-first English language tutor with a realistic interactive avatar, guided lessons, and natural conversation practice.

## Product direction

- English first; additional languages can be added later.
- Two modes: structured CEFR-aligned lessons and open conversation.
- Live speech, responsive turn-taking, and gentle, context-aware corrections.
- Shared lesson board for examples, vocabulary, and interactive activities.
- Learner progress and personalised revision, with explicit controls for data retention.

## Proposed technical foundation

- Responsive web client with microphone controls and optional captions.
- A server-mediated OpenAI GPT-Live voice connection over WebRTC; verify available voice presets and select the best match before committing to one.
- Separate avatar rendering and lip-sync adapter so the avatar provider can be changed independently of the voice provider.
- Structured lesson engine and tool calls for board updates, exercises and learner feedback.
- Server-side API credentials; never ship permanent service keys in browser code or commit them to Git.

## First milestone

1. Establish a responsive classroom interface, with conversation and guided lesson modes.
2. Test low-latency voice, interruptions, and English tutoring instructions with a secure server connection.
3. Evaluate realistic avatar lip-sync, expression and latency against the live audio.
4. Add a first B1 lesson and simple feedback flow, then test with learners.

## Status

A local-only voice prototype is available in [prototype](prototype). It has a server-side GPT-Live WebRTC connection, two teaching prompts, live-caption handling and an audio-reactive generated portrait. Real voice access still requires a project API key and a live session test; true facial lip-sync is not yet implemented. Repository currently public; do not commit secrets, student recordings or private learner information.
