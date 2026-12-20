import { describe, expect, test } from "bun:test";
import imageLoader from "./image-loader";

describe("imageLoader", () => {
  test("serves the small screenshot for narrow widths", () => {
    expect(imageLoader({ src: "/shots/bug-table.webp", width: 640 })).toBe("/shots/bug-table-900.webp");
    expect(imageLoader({ src: "/shots/bug-table.webp", width: 900 })).toBe("/shots/bug-table-900.webp");
  });

  test("serves the large screenshot for wide widths", () => {
    expect(imageLoader({ src: "/shots/bug-table.webp", width: 1920 })).toBe("/shots/bug-table-1600.webp");
  });

  test("leaves other images untouched", () => {
    expect(imageLoader({ src: "/people/dev-happy.jpg", width: 640 })).toBe("/people/dev-happy.jpg");
    expect(imageLoader({ src: "/icon.png", width: 96 })).toBe("/icon.png");
  });
});
