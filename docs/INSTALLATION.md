# Installation and first run

Autonomous YouTube Channel Manager is a portable Agent Skill. It gives an AI assistant a structured operating playbook; it is not a standalone AI model or a YouTube account integration.

## Get the Skill

- Download the repository ZIP: https://github.com/Nadeemahmadbc/autonomous-youtube-channel-manager/archive/refs/heads/main.zip
- Or download only [SKILL.md](../SKILL.md).
- The Skill's main instruction file is always the root-level `SKILL.md`.

## Install in an AI host

1. Open the AI app's Skills, Extensions, Agent Skills, or custom-instructions area.
2. If it supports Agent Skills folders, import the repository folder and keep the folder name `autonomous-youtube-channel-manager`.
3. If it supports only file uploads, upload the root `SKILL.md`.
4. Enable the Skill for the workspace or conversation.
5. Start a new conversation and use one of the example prompts below.

Host interfaces and supported formats change. If an app does not support Skills, you can still attach or paste `SKILL.md` as project instructions, but that is not the same as native Skill installation. Do not assume that every AI app supports the same import method.

## First-run prompts

**Research a channel direction**

    Use the Autonomous YouTube Channel Manager skill.
    My target audience is [country/language], my budget is zero,
    and my available production time is [hours per week].
    Research a shortlist of viable channel niches using current evidence.
    Show sources, risks, confidence and a low-cost validation plan.
    Do not spend credits or choose a niche without my approval.

**Plan one video**

    Use the skill. For my approved niche [niche], find 10 original video ideas.
    Rank them by evidence, audience fit, originality and production effort.
    Then recommend one idea and explain why. Do not write the full script yet.

**Review a video**

    Use the skill to review this video's performance.
    Here are the metrics and date range: [paste metrics].
    Identify what the data supports, what remains uncertain,
    and three experiments for the next upload.

## Use the companion dashboard

Open the [YouTube Studio AI dashboard](https://nadeemahmadbc.github.io/autonomous-youtube-channel-manager/) after the Pages deployment succeeds. If this is the first deployment, the repository owner must first choose Settings → Pages → Source → GitHub Actions. The workflow then publishes the dashboard automatically. It builds task prompts for the installed Skill. See [Dashboard guide](DASHBOARD.md).

The dashboard stores only the optional channel profile in the current browser's local storage. It does not send the profile to a server or connect to YouTube.

## First-run channel brief

Provide only the details the AI cannot already know:
- Existing channel URL or confirmation that it is new.
- Target countries, language and audience.
- Topics to explore or avoid.
- Format: long-form, Shorts, faceless, on-camera, animation or screen recording.
- Publishing capacity and available production time.
- Budget ceiling (zero by default).
- Tools and assets already available.

Never provide passwords, API keys, recovery codes, OAuth tokens or session cookies in chat.

## Capability boundaries

Installing the Skill does not grant account access, fetch private analytics, generate videos, upload content or run background schedules. Those require separate tools and secure authorization. The Skill must explain missing connections rather than pretending an action succeeded.

## Safety defaults

- Research before choosing a niche; date and cite current evidence.
- Label estimates and uncertainty; never promise views, revenue or virality.
- Verify tool pricing, quotas, watermarks and commercial-use rights.
- Require explicit approval before spending, public publishing, scheduling, deleting content or changing channel settings.
