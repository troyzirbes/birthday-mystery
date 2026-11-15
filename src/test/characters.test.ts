import { describe, expect, it } from "vitest";
import { characters, findByCode, portraits } from "@/lib/characters";

describe("character codes", () => {
  it("unlocks Duke Troy with 849201", () => {
    expect(findByCode("849201")?.name).toBe("Duke Troy");
  });
  it("rejects an unknown code", () => {
    expect(findByCode("000000")).toBeUndefined();
  });
  it("has 11 guests, each with a portrait", () => {
    expect(characters).toHaveLength(11);
    for (const c of characters) expect(portraits[c.name]).toBeTruthy();
  });
});
