import { describe, expect, it } from "vitest";
import { buildTaskPrompt } from "./prompt";

describe("buildTaskPrompt", () => {
  it("includes the selected workflow and channel context", () => {
    const result = buildTaskPrompt({
      task: "research",
      channelName: "Signal Lab",
      audience: "US English",
      budget: "zero",
      brief: "Find a sustainable faceless niche.",
    });

    expect(result).toContain("Channel: Signal Lab.");
    expect(result).toContain("Audience: US English.");
    expect(result).toContain("zero cash");
    expect(result).toContain("Research and score viable YouTube niches");
  });

  it("keeps approval and no-fabrication safeguards in every prompt", () => {
    const result = buildTaskPrompt({ task: "publishing" });

    expect(result).toContain("Do not upload or schedule.");
    expect(result).toContain("explicit approval");
    expect(result).toContain("Never claim an integration or action succeeded unless verified.");
  });

  it("uses safe defaults when optional context is missing", () => {
    const result = buildTaskPrompt({ task: "analytics" });

    expect(result).toContain("Channel: not yet named.");
    expect(result).toContain("Audience: not specified.");
    expect(result).toContain("Budget: not specified.");
  });
});
