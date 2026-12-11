/**
 * Repo-local component prop extractor.
 *
 * Parses this package's TypeScript sources with ts-morph for in-repo tests.
 * Do not re-export it from `src/mcp/index.ts`. ts-morph is a devDependency,
 * and `createKovaxProject()` reads `tsconfig.json` from `process.cwd()`, which
 * is not the Kovax repo when a consumer imports `kovax-react/mcp`. The
 * published server serves `data/components.ts` instead.
 */
import { Project, InterfaceDeclaration, PropertySignature, JSDocableNode, SyntaxKind } from "ts-morph";
import * as path from "path";
import { ComponentMeta, ComponentProp } from "../types";

/**
 * Category mapping for components
 */
const COMPONENT_CATEGORIES: Record<string, string> = {
  // Actions
  Button: "Actions",
  IconButton: "Actions",
  ButtonGroup: "Actions",
  
  // Forms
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
  FormError: "Forms",
  FormHelperText: "Forms",
  FormGroup: "Forms",
  
  // Overlays
  Modal: "Overlays",
  Dialog: "Overlays",
  Popover: "Overlays",
  Tooltip: "Overlays",
  Toast: "Overlays",
  Menu: "Overlays",
  
  // Navigation
  Tabs: "Navigation",
  Accordion: "Navigation",
  Collapsible: "Navigation",
  Pagination: "Navigation",
  
  // Data
  Table: "Data",
  DataTable: "Data",
  Avatar: "Data",
  Badge: "Data",
  Progress: "Data",
  Skeleton: "Data",
  
  // Feedback
  Alert: "Feedback",
  
  // Layout
  Box: "Layout",
  Stack: "Layout",
  VStack: "Layout",
  HStack: "Layout",
  Container: "Layout",
  Grid: "Layout",
  Flex: "Layout",
  Center: "Layout",
  Separator: "Layout",
  Bleed: "Layout",
  AspectRatio: "Layout",
  VisuallyHidden: "Layout",
  Sticky: "Layout",
  
  // Typography
  Text: "Typography",
  Heading: "Typography",
  Link: "Typography",
  Code: "Typography",
  Kbd: "Typography",
  List: "Typography",
  ListItem: "Typography",
  Blockquote: "Typography",
  
  // Date/Time
  DatePicker: "Date/Time",
  DateRangePicker: "Date/Time",
  
  // Theme
  ThemeProvider: "Theme",
};

/**
 * Entry point mapping for components
 */
const COMPONENT_ENTRIES: Record<string, string> = {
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
  FormError: "kovax-react/form",
  FormHelperText: "kovax-react/form",
  FormGroup: "kovax-react/form",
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
  DataTable: "kovax-react/table",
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
  Flex: "kovax-react/layout",
  Center: "kovax-react/layout",
  Separator: "kovax-react/layout",
  Bleed: "kovax-react/layout",
  AspectRatio: "kovax-react/layout",
  VisuallyHidden: "kovax-react/layout",
  Sticky: "kovax-react/layout",
  Text: "kovax-react/typography",
  Heading: "kovax-react/typography",
  Link: "kovax-react/typography",
  Code: "kovax-react/typography",
  Kbd: "kovax-react/typography",
  List: "kovax-react/typography",
  ListItem: "kovax-react/typography",
  Blockquote: "kovax-react/typography",
  DatePicker: "kovax-react/date-picker",
  DateRangePicker: "kovax-react/date-picker",
  ThemeProvider: "kovax-react",
};

/**
 * Extract JSDoc description from a node
 */
function getJsDocDescription(node: JSDocableNode): string | undefined {
  const jsDocs = node.getJsDocs();
  if (jsDocs.length === 0) return undefined;
  
  const description = jsDocs[0].getDescription();
  if (typeof description === "string") return description || undefined;
  return undefined;
}

/**
 * Extract prop information from a property signature
 */
function extractProp(prop: PropertySignature): ComponentProp {
  const name = prop.getName();
  const type = prop.getType().getText();
  const hasQuestionToken = prop.hasQuestionToken();
  const description = getJsDocDescription(prop);
  
  // Try to extract default value from JSDoc
  let defaultValue: string | undefined;
  const jsDocs = prop.getJsDocs();
  if (jsDocs.length > 0) {
    const tags = jsDocs[0].getTags();
    const defaultTag = tags.find(t => t.getTagName() === "default");
    if (defaultTag) {
      const comment = defaultTag.getComment();
      if (typeof comment === "string") {
        defaultValue = comment;
      }
    }
  }
  
  return {
    name,
    type,
    required: !hasQuestionToken,
    description,
    defaultValue,
  };
}

/**
 * Extract props from an interface, including inherited props
 */
function extractInterfaceProps(interfaceDecl: InterfaceDeclaration): ComponentProp[] {
  const props: ComponentProp[] = [];
  const seenNames = new Set<string>();
  
  // Get own properties
  for (const prop of interfaceDecl.getProperties()) {
    if (!seenNames.has(prop.getName())) {
      props.push(extractProp(prop));
      seenNames.add(prop.getName());
    }
  }
  
  // Get inherited properties (extends)
  for (const extendedType of interfaceDecl.getExtends()) {
    const expression = extendedType.getExpression();
    const symbol = expression.getSymbol();
    if (symbol) {
      const declarations = symbol.getDeclarations();
      for (const decl of declarations) {
        if (decl.getKind() === SyntaxKind.InterfaceDeclaration) {
          const iface = decl.asKind(SyntaxKind.InterfaceDeclaration);
          if (iface) {
            for (const prop of extractInterfaceProps(iface)) {
              if (!seenNames.has(prop.name)) {
                props.push(prop);
                seenNames.add(prop.name);
              }
            }
          }
        }
      }
    }
  }
  
  return props;
}

/**
 * Find the main props interface for a component
 */
function findPropsInterface(project: Project, componentName: string): InterfaceDeclaration | null {
  const sourceFiles = project.getSourceFiles();
  
  // Look for {ComponentName}Props or {ComponentName}Types
  const possibleNames = [
    `${componentName}Props`,
    `${componentName}Types`,
    `${componentName}RootProps`,
  ];
  
  for (const sourceFile of sourceFiles) {
    for (const iface of sourceFile.getInterfaces()) {
      if (possibleNames.includes(iface.getName())) {
        return iface;
      }
    }
  }
  
  return null;
}

/**
 * Extract component metadata from TypeScript source
 */
export function extractComponentFromSource(componentName: string, project: Project): ComponentMeta | null {
  const propsInterface = findPropsInterface(project, componentName);
  
  if (!propsInterface) {
    return null;
  }
  
  const props = extractInterfaceProps(propsInterface);
  const description = getJsDocDescription(propsInterface) || `${componentName} component`;
  
  return {
    name: componentName,
    description,
    category: COMPONENT_CATEGORIES[componentName] || "Other",
    props,
    examples: [],
    entryPoint: COMPONENT_ENTRIES[componentName] || "kovax-react",
  };
}

/**
 * Extract all components from the project
 */
export function extractAllComponentsFromProject(project: Project): ComponentMeta[] {
  const components: ComponentMeta[] = [];
  
  for (const componentName of Object.keys(COMPONENT_CATEGORIES)) {
    const meta = extractComponentFromSource(componentName, project);
    if (meta) {
      components.push(meta);
    }
  }
  
  return components;
}

/**
 * Create a ts-morph Project instance for Kovax
 */
export function createKovaxProject(): Project {
  const project = new Project({
    tsConfigFilePath: path.resolve(process.cwd(), "tsconfig.json"),
    skipAddingFilesFromTsConfig: true,
  });
  
  // Add all component source files
  project.addSourceFilesAtPaths([
    "src/components/**/*.ts",
    "src/components/**/*.tsx",
  ]);
  
  return project;
}