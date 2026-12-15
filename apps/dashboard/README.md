# Channel OS dashboard

React + TypeScript + Vite frontend for Autonomous YouTube Channel Manager.

## Requirements

- Node.js 22 or newer
- npm 10 or newer

## Local development

    npm install
    npm run dev

## Quality checks

    npm run typecheck
    npm run test
    npm run build

## Deployment

The GitHub Pages workflow builds this directory and deploys `dist/` under the repository's Pages base path. The dashboard profile is currently stored in browser local storage only. It does not connect to the API or YouTube yet.

Do not put API keys, OAuth tokens or private credentials in Vite environment variables prefixed with `VITE_`: those values are exposed to browser code.
