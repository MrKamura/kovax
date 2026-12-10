import { Project } from "ts-morph";
import { ComponentMeta, ComponentProp } from "../types";

const project = new Project({
  tsConfigFilePath: "./tsconfig.json",
});

/**
 * Extract prop information from a TypeScript interface
 */
function extractProps(interfaceName: string): ComponentProp[] {
  const sourceFiles = project.getSourceFiles();
  const props: ComponentProp[] = [];

  for (const sourceFile of sourceFiles) {
    const interfaces = sourceFile.getInterfaces();
    const targetInterface = interfaces.find((i) => i.getName() === interfaceName);

    if (targetInterface) {
      for (const prop of targetInterface.getProperties()) {
        const name = prop.getName();
        const type = prop.getType().getText();
        const hasQuestionToken = prop.hasQuestionToken();
        const jsDoc = prop.getJsDocs()[0];
        const description = jsDoc?.getDescription();

        // Try to get default value from JSDoc or variable declaration
        let defaultValue: string | undefined;
        const defaultComment = jsDoc?.getTags().find((t) => t.getTagName() === "default");
        if (defaultComment) {
          const comment = defaultComment.getComment();
          defaultValue = typeof comment === "string" ? comment.trim() : undefined;
        }

        props.push({
          name,
          type,
          required: !hasQuestionToken,
          description,
          defaultValue,
        });
      }
      break;
    }
  }

  return props;
}

/**
 * Extract component metadata from source code
 */
export function extractComponentMeta(componentName: string): ComponentMeta | null {
  const sourceFiles = project.getSourceFiles();

  for (const sourceFile of sourceFiles) {
    const classes = sourceFile.getClasses();
    const functions = sourceFile.getFunctions();

    // Look for component definition
    let componentFunc = functions.find((f) => f.getName() === componentName);
    if (!componentFunc) {
      // Try to find forwardRef or memo wrapper
      const variableStatements = sourceFile.getVariableStatements();
      for (const stmt of variableStatements) {
        const decls = stmt.getDeclarations();
        for (const decl of decls) {
          const name = decl.getName();
          if (name === componentName) {
            const init = decl.getInitializer();
            if (init) {
              // Check if it's a forwardRef or memo call
              const text = init.getText();
              if (text.includes("forwardRef") || text.includes("memo")) {
                componentFunc = decl as any;
                break;
              }
            }
          }
        }
      }
    }

    if (componentFunc) {
      // Find the props type
      const params = (componentFunc as any).getParameters?.() || [];
      let propsType: string | null = null;

      if (params.length > 0) {
        const firstParam = params[0];
        propsType = firstParam.getType().getText();
      }

      // Extract props from the type
      const props = propsType ? extractProps(propsType.replace("Props", "")) : [];

      // Get JSDoc description
      const jsDoc = (componentFunc as any).getJsDocs?.()[0];
      const description = jsDoc?.getDescription()?.trim() || `${componentName} component`;

      return {
        name: componentName,
        description,
        category: inferCategory(componentName),
        props,
        examples: [], // Will be populated from examples.json
        entryPoint: inferEntryPoint(componentName),
      };
    }
  }

  return null;
}

/**
 * Infer component category from name
 */
function inferCategory(componentName: string): string {
  const categories: Record<string, string> = {
    Button: "Actions",
    IconButton: "Actions",
    ButtonGroup: "Actions",
    Input: "Forms",
    Textarea: "Forms",
    Select: "Forms",
    Combobox: "Forms",
    Checkbox: "Forms",
    Radio: "Forms",
    Switch: "Forms",
    Form: "Forms",
    FormControl: "Forms",
    FormLabel: "Forms",
    Modal: "Overlays",
    Dialog: "Overlays",
    Popover: "Overlays",
    Tooltip: "Overlays",
    Toast: "Overlays",
    Menu: "Navigation",
    Tabs: "Navigation",
    Accordion: "Navigation",
    Collapsible: "Navigation",
    Pagination: "Navigation",
    Table: "Data",
    Avatar: "Data",
    Badge: "Data",
    Progress: "Data",
    Skeleton: "Data",
    Alert: "Feedback",
    Box: "Layout",
    Stack: "Layout",
    VStack: "Layout",
    HStack: "Layout",
    Container: "Layout",
    Grid: "Layout",
    Text: "Typography",
    Heading: "Typography",
    Link: "Typography",
    DatePicker: "Date/Time",
  };

  return categories[componentName] || "Other";
}

/**
 * Infer entry point from component name
 */
function inferEntryPoint(componentName: string): string {
  const entryPoints: Record<string, string> = {
    Button: "kovax-react/button",
    IconButton: "kovax-react/button",
    ButtonGroup: "kovax-react/button",
    Input: "kovax-react/input",
    Textarea: "kovax-react/input",
    Select: "kovax-react/input",
    Combobox: "kovax-react/input",
    Checkbox: "kovax-react/form",
    Radio: "kovax-react/form",
    Switch: "kovax-react/form",
    Form: "kovax-react/form",
    FormControl: "kovax-react/form",
    FormLabel: "kovax-react/form",
    Modal: "kovax-react/overlays",
    Dialog: "kovax-react/overlays",
    Popover: "kovax-react/overlays",
    Tooltip: "kovax-react/overlays",
    Toast: "kovax-react/overlays",
    Menu: "kovax-react/menu",
    Tabs: "kovax-react/tabs",
    Accordion: "kovax-react/accordion",
    Collapsible: "kovax-react/accordion",
    Pagination: "kovax-react/pagination",
    Table: "kovax-react/table",
    Avatar: "kovax-react/avatar",
    Badge: "kovax-react/badge",
    Progress: "kovax-react/progress",
    Skeleton: "kovax-react/skeleton",
    Alert: "kovax-react/alert",
    Box: "kovax-react/layout",
    Stack: "kovax-react/layout",
    VStack: "kovax-react/layout",
    HStack: "kovax-react/layout",
    Container: "kovax-react/layout",
    Grid: "kovax-react/layout",
    Text: "kovax-react/typography",
    Heading: "kovax-react/typography",
    Link: "kovax-react/typography",
    DatePicker: "kovax-react/date-picker",
  };

  return entryPoints[componentName] || "kovax-react";
}

/**
 * Extract all components from the library
 */
export function extractAllComponents(): ComponentMeta[] {
  const componentNames = [
    "Button",
    "IconButton",
    "ButtonGroup",
    "Input",
    "Textarea",
    "Select",
    "Combobox",
    "Checkbox",
    "Radio",
    "Switch",
    "Form",
    "FormControl",
    "FormLabel",
    "Modal",
    "Dialog",
    "Popover",
    "Tooltip",
    "Toast",
    "Menu",
    "Tabs",
    "Accordion",
    "Collapsible",
    "Pagination",
    "Table",
    "Avatar",
    "Badge",
    "Progress",
    "Skeleton",
    "Alert",
    "Box",
    "Stack",
    "VStack",
    "HStack",
    "Container",
    "Grid",
    "Text",
    "Heading",
    "Link",
    "DatePicker",
  ];

  const components: ComponentMeta[] = [];

  for (const name of componentNames) {
    const meta = extractComponentMeta(name);
    if (meta) {
      components.push(meta);
    }
  }

  return components;
}