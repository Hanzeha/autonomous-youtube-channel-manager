export type PromptTask = "research" | "ideas" | "scripts" | "production" | "publishing" | "analytics" | "overview" | "settings";

export type PromptContext = {
  task: PromptTask;
  channelName?: string;
  audience?: string;
  budget?: string;
  brief?: string;
};

const taskInstructions: Record<PromptTask, string> = {
  research: "Research and score viable YouTube niches using current, dated evidence. Compare demand, competition, small-channel outliers, repeatability, originality, risks and production feasibility. Return a shortlist and a low-cost validation experiment.",
  ideas: "Generate original video ideas from current demand, audience questions and competitor gaps. For each, include viewer promise, unique angle, evidence, hook, format, effort and risk. Rank transparently; do not promise virality.",
  scripts: "Develop an original, voiceover-ready script. Include three hooks, a clear promise, structured story beats, visual directions, transitions, ending, fact-check checklist and source links. Never invent facts or imitate another creator.",
  production: "Create a production plan with scene-by-scene shots, timestamps, narration, visual prompts, on-screen text, sound design, asset rights, editing notes and a realistic free-first workflow.",
  publishing: "Prepare accurate YouTube packaging: title options, recommended title, description, chapters only when timestamps exist, relevant tags, thumbnail concepts and a complete pre-publish checklist. Do not upload or schedule.",
  analytics: "Analyze only the metrics supplied or available through an authorized integration. State the time range, data limitations and likely bottleneck. Recommend three measurable experiments; never invent missing data.",
  overview: "Review the channel plan and identify the highest-value next action.",
  settings: "Help complete the channel operating brief without asking for information already provided.",
};

export function buildTaskPrompt(context: PromptContext): string {
  const channel = context.channelName?.trim() || "not yet named";
  const audience = context.audience?.trim() || "not specified";
  const budget = context.budget === "zero"
    ? "zero cash; do not use paid services or credits"
    : context.budget?.trim() || "not specified";
  const brief = context.brief?.trim() || "Use only established context; identify genuinely blocking unknowns.";

  return [
    "Use the Autonomous YouTube Channel Manager skill.",
    `Channel: ${channel}.`,
    `Audience: ${audience}.`,
    `Budget: ${budget}.`,
    `Working brief: ${brief}`,
    taskInstructions[context.task],
    "Research current claims and cite sources with dates. Separate facts, estimates and hypotheses. Do not request secrets. Ask for explicit approval before spending money, publishing, scheduling, deleting content or changing channel settings. Never claim an integration or action succeeded unless verified.",
  ].join("\n\n");
}
