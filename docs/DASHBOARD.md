# Dashboard companion

The repository includes a responsive static dashboard at the root-level `index.html`.

## Open the hosted dashboard

After the GitHub Pages workflow has completed successfully:

https://nadeemahmadbc.github.io/autonomous-youtube-channel-manager/

If the site has not deployed yet, open `index.html` locally in a modern browser.

## What it does

- Provides navigation for overview, niche research, video ideas, script writing, production planning, SEO/upload preparation, analytics review and channel setup.
- Builds task-specific prompts that users can copy into Claude, ChatGPT or another compatible AI host where the Agent Skill is installed.
- Saves the optional channel profile in the current browser using local storage.
- Works without a build system, package installation, paid service or backend.

## Typical workflow

1. Install the root `SKILL.md` in a compatible AI host.
2. Open the dashboard and complete Channel Setup.
3. Choose a workflow and enter the requested details.
4. Generate and copy the prompt.
5. Paste it into the AI conversation where the Skill is enabled.
6. Review evidence and outputs; approve consequential actions yourself.

## What it does not do

- It is not an AI model, backend, account system or YouTube integration.
- It does not connect to YouTube, fetch live metrics, upload videos, schedule releases or generate media.
- It does not store credentials or send the locally saved profile to a server.
- It cannot make an AI host follow the Skill; the Skill must be installed or supplied separately.

## Privacy

The channel profile is stored with browser local storage on the device/browser where it is entered. Do not use a shared or public computer for private channel notes. Clear the browser's site data or use the dashboard's Clear local profile control to remove the saved profile from that browser.

## Deployments

Before the first deployment, the repository owner must enable Pages once: open repository Settings → Pages → Build and deployment → Source, then select **GitHub Actions** and save. The connected GitHub automation cannot change this repository setting because its authorization does not include Pages administration. After this one-time setting, the workflow in `.github/workflows/deploy-pages.yml` validates the dashboard and deploys `index.html` automatically when the dashboard or its validation script changes. Check the Actions tab for the deployment result.
