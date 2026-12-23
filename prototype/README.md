# Run the voice MVP locally

Requires Node.js 22+ and an OpenAI project with GPT-Live API access and billing enabled. Do not paste API keys into the client or commit them to Git.

From the cloned repository:

```sh
export OPENAI_API_KEY='YOUR_KEY'
node prototype/server.mjs
```

Open http://localhost:3000 and choose a voice and mode. Press Start and allow microphone access. Press End to close the session. A billable voice session starts only after the user initiates a connection. To explore the interface without using the service, leave the key unset. The server binds to loopback and checks the local request origin. Do not deploy this version publicly; authentication, abuse prevention, session quotas and HTTPS need to be added first.

## Prototype limitations

The portrait is an original AI-generated still image with a sound-reactive speaking indicator, not a fully animated face. Voice preset Marin is the default, not confirmed to match the current ChatGPT voice. Caption events and microphone controls are implemented against the documented GPT-Live WebRTC API, but the live upstream service needs an authorized integration test. The browser does not persist learner information. OpenAI service data handling still applies. No student accounts, curriculum engine, pronunciation scoring, or recorded sessions are included.

Official connection guide: https://developers.openai.com/api/docs/guides/voice-webrtc
