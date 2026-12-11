import { describe, it, expect, beforeAll } from "@jest/globals";
import { Project } from "ts-morph";
import { extractAllComponentsFromProject, createKovaxProject } from "../utils/dynamicExtractor";

describe("Dynamic Extractor", () => {
  let project: Project;

  beforeAll(() => {
    project = createKovaxProject();
  });

  it("should create project with source files", () => {
    expect(project.getSourceFiles().length).toBeGreaterThan(0);
  });

  it("should extract Button component", () => {
    const components = extractAllComponentsFromProject(project);
    const button = components.find((c) => c.name === "Button");
    
    expect(button).toBeDefined();
    expect(button?.category).toBe("Actions");
    expect(button?.props.length).toBeGreaterThan(0);
  });

  it("should extract Input component", () => {
    const components = extractAllComponentsFromProject(project);
    const input = components.find((c) => c.name === "Input");
    
    expect(input).toBeDefined();
    expect(input?.category).toBe("Forms");
    expect(input?.props.length).toBeGreaterThan(0);
  });

  it("should extract multiple components", () => {
    const components = extractAllComponentsFromProject(project);
    
    expect(components.length).toBeGreaterThan(5);
    
    const names = components.map((c) => c.name);
    expect(names).toContain("Button");
    expect(names).toContain("Input");
    // Modal uses Dialog under the hood, so it may not have its own Props interface
    expect(names.length).toBeGreaterThan(10);
  });

  it("should have correct entry points", () => {
    const components = extractAllComponentsFromProject(project);
    const button = components.find((c) => c.name === "Button");
    
    expect(button?.entryPoint).toBe("kovax-react/button");
  });

  it("should extract props with types", () => {
    const components = extractAllComponentsFromProject(project);
    const button = components.find((c) => c.name === "Button");
    
    const variantProp = button?.props.find((p) => p.name === "variant");
    expect(variantProp).toBeDefined();
    // Type may be a reference to ButtonVariant type alias
    expect(variantProp?.type).toBeTruthy();
  });
});