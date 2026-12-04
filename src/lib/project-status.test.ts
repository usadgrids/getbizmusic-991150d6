import { describe, expect, it } from "vitest";

import { PROJECT_PAUSED } from "./project-status";

describe("project pause switch", () => {
  it("keeps the entire website paused", () => {
    expect(PROJECT_PAUSED).toBe(true);
  });
});
