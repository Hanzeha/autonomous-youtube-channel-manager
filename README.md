# Autonomous YouTube Channel Manager

An open, reusable Agent Skill for YouTube niche discovery, trend and competitor research, outlier analysis, original ideas and scripts, production planning, thumbnails, SEO metadata, upload preparation, and analytics.

**Important:** This repository contains an instruction skill, not a turnkey video-generation server. It does not itself provide YouTube API access, media rendering, paid AI credits, or background scheduling. Those capabilities depend on tools and integrations available in the agent host.

## Features

- Niche discovery with transparent evidence and risk scoring
- Trend, competitor, and small-channel outlier research
- Ranked original video ideas
- Hooks, outlines, scripts, storyboards, and fact-check lists
- AI voice/video production planning
- Thumbnail concepts and YouTube metadata
- Upload preparation and approval-gated scheduling
- Analytics review and a learning loop
- Free-first budget controls and credit conservation

## Install

### Agent skill folder

Download or clone this repository. Place the repository folder in the skills directory supported by your agent host. A common project-level layout is:

    your-project/
      .agents/
        skills/
          autonomous-youtube-channel-manager/
            SKILL.md

Some hosts use a different skills directory. Follow the host's current documentation.

### Mobile skill hosts (including Freebuff)

1. Open the host app's Skills section.
2. Choose its import/upload option if available.
3. Upload the root SKILL.md file from this repository.
4. Enable the skill and try the first prompt below.

Exact menu names and supported import methods depend on the host app and version. This repository does not assume a specific slash command.

### First prompt

    Use the Autonomous YouTube Channel Manager skill.
    My budget is zero. Research and compare YouTube niches for an English-language channel.
    Use current evidence, avoid paid tools and unnecessary API credits, and do not finalize a niche until you show me the shortlist, risks, and evidence.

## Free-first behavior

When the user chooses zero cash, the skill prohibits paid subscriptions, trials, API credits, or compute without approval. It prefers original screen recordings, open-source/local editing, and licensed assets. It requires checking free-tier quotas, watermarks, card requirements, and commercial-use rights. It batches research and avoids repeated calls that add no useful evidence.

Free does not mean unlimited. Video generation, voice services, and research platforms may have quotas or paid restrictions.

## Publishing safety

The skill requires explicit approval before public publishing, scheduling a public release, spending money, changing visibility, deleting videos, or changing channel settings. It requires verification of upload results rather than claiming success after an attempted action.

## Policy and rights references

- [YouTube channel monetization policies](https://support.google.com/youtube/answer/1311392)
- [YouTube altered or synthetic content disclosure](https://support.google.com/youtube/answer/14328491)
- [YouTube Data API documentation](https://developers.google.com/youtube/v3)

Check current official guidance before publishing. The user remains responsible for copyright, licensing, disclosures, and platform compliance.

## Compatibility

This is a portable Markdown Agent Skill for hosts that accept a SKILL.md instruction file. Tool integrations vary by host. No particular connector, MCP server, model, or paid service is bundled or guaranteed.

## Dashboard companion

A responsive companion dashboard is included in [index.html](index.html). It generates workflow-specific prompts for use with an AI host where this Skill is installed and stores an optional channel profile locally in the browser. It is not an AI backend or YouTube API integration. See [Dashboard guide](docs/DASHBOARD.md) for details and GitHub Pages setup.

## Project documentation

- [Installation and first run](docs/INSTALLATION.md)
- [Version 1.0.0 release notes](docs/RELEASE_NOTES_v1.0.0.md)
- [Changelog](CHANGELOG.md)
- [Contributing guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## License

MIT. See LICENSE.

Issues and pull requests are welcome. Use the repository issue templates and read CONTRIBUTING.md first. Never submit API keys, passwords, OAuth tokens, private channel data, or copyrighted media.
