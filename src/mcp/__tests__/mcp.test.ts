import { describe, it, expect } from "@jest/globals";
import { getAllComponents } from "../data/components";
import { extractTokens } from "../utils/tokenExtractor";
import { examples, searchExamples, getExample } from "../data/examples";

describe("MCP Data", () => {
  it("should have component metadata", () => {
    const components = getAllComponents();
    expect(components.length).toBeGreaterThan(0);
    
    const button = components.find((c) => c.name === "Button");
    expect(button).toBeDefined();
    expect(button?.category).toBe("Actions");
    expect(button?.props.length).toBeGreaterThan(0);
  });

  it("should extract token metadata", () => {
    const tokens = extractTokens();
    expect(tokens.length).toBeGreaterThan(0);
    
    const colors = tokens.find((t) => t.name === "colors");
    expect(colors).toBeDefined();
    expect(colors?.tokens.length).toBeGreaterThan(0);
    
    const primary500 = colors?.tokens.find((t) => t.path === "colors.primary.500");
    expect(primary500).toBeDefined();
    expect(primary500?.value).toBe("#3b82f6");
  });
});

describe("MCP Examples", () => {
  it("should have examples", () => {
    expect(examples.length).toBeGreaterThan(0);
  });

  it("should search examples by query", () => {
    const results = searchExamples("button");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].components).toContain("Button");
  });

  it("should get example by name", () => {
    const example = getExample("basic-button");
    expect(example).toBeDefined();
    expect(example?.name).toBe("basic-button");
    expect(example?.code).toContain("Button");
  });

  it("should return null for non-existent example", () => {
    const example = getExample("non-existent");
    expect(example).toBeNull();
  });
});