import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it, expect } from "@jest/globals";
import { componentMetadata, getAllComponents } from "../data/components";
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

  it("should list each component once", () => {
    const names = componentMetadata.map((component) => component.name);
    expect(new Set(names).size).toBe(names.length);
    expect(getAllComponents()).toHaveLength(names.length);

    const forms = getAllComponents("Forms").map((component) => component.name);
    expect(new Set(forms).size).toBe(forms.length);
    expect(forms).toContain("Checkbox");
  });

  it("should not export the ts-morph extractor from the public entry", () => {
    const source = readFileSync(path.join(process.cwd(), "src/mcp/index.ts"), "utf8");
    expect(source).not.toContain("dynamicExtractor");
    expect(source).not.toContain("ts-morph");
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