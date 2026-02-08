# Dev Server

This folder contains a minimal Node.js/Express dev server that mirrors the existing PHP endpoints.

## Run
1. `npm install`
2. `npm run dev`

The server listens on `http://localhost:3000` and exposes the PHP-like paths used by the extension.

All endpoints are stubbed and return JSON (or simple HTML for page routes). Update each handler to match your real server responses.

## Twilio Token Generation
`chrom_ext_token.php` now generates a real Twilio Voice access token when these env vars are set:
- `TWILIO_ACCOUNT_SID`
- `TWILIO_API_KEY`
- `TWILIO_API_SECRET`
- `TWILIO_TWIML_APP_SID`

Optional:
- `TWILIO_IDENTITY` (fallback if the extension does not send an identity)

## Local .env
Create `server/.env` based on `server/.env.example`. The dev server auto-loads it.
