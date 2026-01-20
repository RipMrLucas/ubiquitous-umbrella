# Private Free Model Hub

A tiny owner-only site for sending prompts through your OpenAI API key. It uses a single access token to keep the UI private.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the sample env file and update values:
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm start
   ```

Open `http://localhost:3000` and enter your `ADMIN_TOKEN` in the UI.

## GitHub Pages note

GitHub Pages serves static files only. This repo keeps the UI at the repository root so Pages can
publish from the main branch. The API endpoint in `server.js` still requires a Node server running
with your `OPENAI_API_KEY` and `ADMIN_TOKEN`, so you will need to host the backend separately if
you plan to use Pages for the front end.

## Notes

- The OpenAI key is only read from `OPENAI_API_KEY` in the environment. Do not commit your real key.
- The "Free models" section is a placeholder to extend after the core workflow is verified.
