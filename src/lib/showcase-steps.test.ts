import { describe, expect, test } from "bun:test";
import { stepIndexForProgress } from "./showcase-steps";

describe("stepIndexForProgress", () => {
  test("switches to the second shot halfway through a pair", () => {
    expect(stepIndexForProgress(0, 2)).toBe(0);
    expect(stepIndexForProgress(0.49, 2)).toBe(0);
    expect(stepIndexForProgress(0.5, 2)).toBe(1);
    expect(stepIndexForProgress(0.99, 2)).toBe(1);
  });

  test("splits scroll progress evenly across more steps", () => {
    expect(stepIndexForProgress(0.13, 8)).toBe(1);
    expect(stepIndexForProgress(0.5, 8)).toBe(4);
  });

  test("stays inside the step range at and beyond the edges", () => {
    expect(stepIndexForProgress(1, 2)).toBe(1);
    expect(stepIndexForProgress(1.4, 2)).toBe(1);
    expect(stepIndexForProgress(-0.2, 2)).toBe(0);
  });
});
