# Prime Protocols Connected Studio v6

This is a server-backed pilot. Opening index.html directly only gives the template workflow. Use Node.js 24 and internet access. Existing posts, reviews and results stay in browser storage. Generation sends the current brief and copy to OpenAI or the visual prompt to OpenArt. Never include patient data. No auto-publishing.

## Windows on one PC

1. Install Node.js 24 from https://nodejs.org/ and extract the entire ZIP to a private folder.
2. Double-click Start-Windows.cmd. It installs dependencies and opens a fresh .env.local file in Notepad on first run.
3. Keep both generated secrets. Store STUDIO_PASSWORD in your password manager. Paste a project API key after OPENAI_API_KEY= then save and close Notepad. Obtain the key at https://platform.openai.com/api-keys and enable API billing. Do not send it in chat. For subsequent changes edit .env.local and restart.
4. Keep the console running. Open http://127.0.0.1:3030/ and go to Production desk. Enter STUDIO_PASSWORD, then Connect OpenArt. Return to the same address after authorising. Close the console to stop the server.
5. If local OAuth registration or the loopback callback is refused, use the HTTPS deployment option. The studio cannot reuse ChatGPT's existing connected account.

On Mac or Linux run npm ci then node setup.js from the extracted folder. Edit .env.local as above and run npm start. Do not run setup twice. The local server only accepts loopback requests.

## Host for staff

1. Use a new private GitHub repository. Commit the extracted source at repository root, including api/, package-lock.json and .gitignore. Never upload .env.local, node_modules, credentials or staff backups. GitHub Pages alone cannot run this API.
2. Import the repo into Vercel as Other. Use Node.js 24, npm ci, no build command and the project root as the output. Do not expose this pilot publicly. Protect the entire production deployment and previews using your organisation's access controls before sharing. The studio password protects paid API calls only. It does not hide the bundled calendar or restrict approval roles.
3. In the Vercel project environment variables set APP_ORIGIN to the exact HTTPS production origin without a trailing slash. Use a stable domain. Set a strong random STUDIO_PASSWORD (at least 16 characters), an independent SESSION_SECRET (at least 32 characters), OPENAI_API_KEY, OPENAI_MODEL=gpt-5-mini and MAX_CREDITS=100 or another positive per-render cap. Generate separate random strings with node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))". Use fresh secrets for hosted use. Redeploy after changes.
4. Set spending controls with the providers, apply Vercel rate limits for /api/studio and test with one authorised user. Staff sign into OpenArt separately in each browser. The default OpenArt project receives the media. The generation session lasts up to eight hours. Signing out doesn't erase local drafts.
5. Verify sign-in returns to https://YOUR-DOMAIN/api/studio and back to the studio. The MCP server must accept dynamic registration of this client and provide openart_* tools. This requires an end-to-end trial with your account. If registration fails, use the manual prompts and check OpenArt client access with your administrator. Do not share tokens.

## Staff workflow

Use Save backup in v5, then Restore in v6 on a fresh browser profile. This replaces the local quarter. A new address has separate browser storage. Use different browser profiles for different staff. Assign one owner per draft. Use Review sheet HTML to hand work to a manager. Shared hosting does not synchronise local edits. Back up regularly and keep all exports private.

Open Develop, choose audience, goal, format and intensity. Generate copy returns an editable pack and preserves locked fields. Check the factual wording, especially locked copy. Review A/B then select Create image or Create video. Choose a text model, check the prompt and available duration and ratio, get the quote, approve the spend and submit one render. Start with a low-cost proof. Manually check the result on the same post after the indicated delay. Open the original to save it. Job IDs persist in local backups. Temporary media links refresh on checking. If a submission times out, check OpenArt before retrying. Model-specific options vary. Video is a generated clip and may require editing, captions, branding and audio. Review the actual media before recording approval. Final text exports do not embed generated files.

## Verification and limits

Run node test.js for local HTTP tests using mocked OpenAI responses. No real account is used. No background queue, automatic posting, shared database, enforced manager roles, per-user quotas or independent advertising certification is included. This pilot uses OpenAI Responses and the OpenArt MCP server with OAuth. Payment and provider access are separate. Live OAuth, paid generation and hosted deployment still need validation.
