# Netlify React Starter

The app is split into two independently managed packages:

- `frontend/` — React + Vite site.
- `backend/` — Netlify Function serving the `/api/hello` endpoint.

Netlify deploys the frontend and function together. A rewrite sends `/api/**`
requests to the matching function without needing CORS configuration.

## Deploy from GitHub

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**, connect
   GitHub, and select the repository.
3. Keep the repository root as the base directory. Netlify reads
   `netlify.toml` for the build command, publish directory, Node.js version,
   functions directory, and API rewrite.
4. Choose **Deploy site**. Netlify builds both packages and publishes the
   frontend and backend. Open the generated site URL and click **Test the
   backend**.

After connecting the repository, pushes to its production branch trigger new
deploys automatically. No Firebase setup or GitHub Actions secrets are needed
for this sample.

## Run locally

Install dependencies and run the frontend:

```sh
npm ci --prefix frontend
npm ci --prefix backend
npm run dev --prefix frontend
```

The Vite server runs the frontend only. To test both the frontend and function
through Netlify's local routing, install the Netlify CLI and run `netlify dev`
from the project root:

```sh
npm install --global netlify-cli
netlify dev
```
