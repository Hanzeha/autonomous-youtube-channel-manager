# Autonomous YouTube Channel Manager

A free-first, reusable Agent Skill and companion dashboard for planning and improving a YouTube channel: niche discovery, trend and competitor research, video ideas, original scripts, production planning, thumbnails, SEO, upload preparation and analytics.

[![GitHub license](https://img.shields.io/github/license/Nadeemahmadbc/autonomous-youtube-channel-manager)](LICENSE)
[![Dashboard deployment](https://github.com/Nadeemahmadbc/autonomous-youtube-channel-manager/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Nadeemahmadbc/autonomous-youtube-channel-manager/actions/workflows/deploy-pages.yml)

## Try it

- **[Open the dashboard](https://nadeemahmadbc.github.io/autonomous-youtube-channel-manager/)** — available after the Pages workflow succeeds.
- **[Download the Skill + project ZIP](https://github.com/Nadeemahmadbc/autonomous-youtube-channel-manager/archive/refs/heads/main.zip)**.
- **[Read the main Skill instructions](SKILL.md)**.
- **[Install and get started](docs/INSTALLATION.md)**.

## What you get

- Niche discovery with transparent evidence and risk scoring.
- Trend, competitor and small-channel outlier research.
- Ranked original video ideas.
- Hooks, outlines, scripts, storyboards and fact-check lists.
- AI voice/video production planning.
- Thumbnail concepts and YouTube metadata.
- Upload preparation and approval-gated publishing workflows.
- Analytics review and a learning loop.
- Free-first budget controls and research-credit conservation.
- A responsive dashboard that builds task-specific prompts for the installed Skill.

## Technology and application architecture

The portable `SKILL.md` stays in Markdown for cross-host compatibility. The application foundation is being upgraded separately:

- **Dashboard:** React + TypeScript + Vite in `apps/dashboard`.
- **API:** Python + FastAPI in `apps/api`.
- **Quality:** strict TypeScript checks, Vitest unit tests, Ruff lint and pytest.
- **YouTube access:** planned through the official YouTube API and OAuth 2.0; not connected yet.

The new application foundation is under active development. The current public static dashboard remains the fallback until the new app has passed the full release and deployment checks. See [Architecture and upgrade plan](docs/ARCHITECTURE.md).

### Run the dashboard locally

    cd apps/dashboard
    npm install
    npm run dev

### Run the API locally

    cd apps/api
    python -m venv .venv
    source .venv/bin/activate
    python -m pip install -e ".[dev]"
    uvicorn app.main:app --reload

The API currently exposes a health endpoint only. Authentication, persistent workspaces, YouTube OAuth, analytics, upload operations and AI/media providers are not yet implemented.

## How the dashboard and Skill work together

1. Install the root `SKILL.md` in an AI host that supports Agent Skills (or attach it as project instructions where native Skills are unavailable).
2. Open the dashboard and set up your channel profile.
3. Choose a workflow, fill in its short brief and generate a prompt.
4. Copy that prompt into the AI conversation where the Skill is enabled.
5. Review the AI's evidence and outputs before approving consequential actions.

The dashboard is a prompt-building companion. It is not an AI backend, account system or YouTube integration. It does not fetch private analytics, render videos, upload content or schedule releases.

## Install

### Fastest option

Download the [repository ZIP](https://github.com/Nadeemahmadbc/autonomous-youtube-channel-manager/archive/refs/heads/main.zip), extract it, and import the root `SKILL.md` into your AI host's Skills or agent-instructions area.

### Skill folder layout

For hosts that support Agent Skills folders, use a layout like:

    your-project/
      .agents/
        skills/
          autonomous-youtube-channel-manager/
            SKILL.md

Other hosts may use a different directory. Follow the host's current documentation. Exact import options vary by product and version.

### First prompt

    Use the Autonomous YouTube Channel Manager skill.
    My target audience is [country/language], my budget is zero,
    and I can spend [hours per week] on production.
    Research a shortlist of viable niches with current evidence,
    risks and a low-cost validation plan. Do not spend credits
    or finalize a niche without my approval.

See [Installation and first run](docs/INSTALLATION.md) for more examples.

## Free-first behavior

When the user chooses zero cash, the Skill prohibits paid subscriptions, trials, API credits or compute without approval. It prefers original screen recordings, open-source/local editing and rights-cleared assets. It requires checking free-tier quotas, watermarks, card requirements and commercial-use rights. It batches research and avoids repeated calls that add no useful evidence.

Free does not mean unlimited. Video generation, voice services and research platforms may have quotas or paid restrictions.

## Publishing safety

The Skill requires explicit approval before public publishing, scheduling a public release, spending money, changing visibility, deleting videos or changing channel settings. It requires verification of upload results rather than claiming success after an attempted action.

## Compatibility and privacy

This is a portable Markdown Agent Skill for hosts that accept a `SKILL.md` instruction file. Tool integrations vary by host; no particular connector, MCP server, model or paid service is bundled or guaranteed.

The dashboard saves its optional channel profile in the current browser's local storage. It does not send the profile to a server and should not be used for private notes on a shared computer. Never paste credentials into the dashboard or public files.

## Policy and rights references

- [YouTube channel monetization policies](https://support.google.com/youtube/answer/1311392)
- [YouTube altered or synthetic content disclosure](https://support.google.com/youtube/answer/14328491)
- [YouTube Data API documentation](https://developers.google.com/youtube/v3)

Check current official guidance before publishing. The user remains responsible for copyright, licensing, disclosures and platform compliance.

## Project documentation

- [Dashboard guide](docs/DASHBOARD.md)
- [Architecture and upgrade plan](docs/ARCHITECTURE.md)
- [Installation and first run](docs/INSTALLATION.md)
- [Version 1.1.0 release notes](docs/RELEASE_NOTES_v1.1.0.md)
- [Changelog](CHANGELOG.md)
- [Contributing guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## License

MIT. See [LICENSE](LICENSE).

Issues and pull requests are welcome. Use the repository issue templates and read CONTRIBUTING.md first. Never submit API keys, passwords, OAuth tokens, private channel data or copyrighted media.
