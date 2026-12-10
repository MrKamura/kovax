import { ComponentMeta } from "../types";

/**
 * Static component metadata for MCP server
 * This avoids complex TypeScript parsing and provides reliable data
 */
export const componentMetadata: ComponentMeta[] = [
  {
    name: "Button",
    description: "Button component with variants, loading states, and icons",
    category: "Actions",
    props: [
      {
        name: "variant",
        type: '"solid" | "outline" | "ghost" | "link" | "destructive"',
        required: false,
        description: "Visual style variant",
        defaultValue: "solid",
      },
      {
        name: "color",
        type: "ColorName",
        required: false,
        description: "Color palette name",
        defaultValue: "primary",
      },
      {
        name: "size",
        type: "SizeKey | string | number",
        required: false,
        description: "Button size",
        defaultValue: "md",
      },
      {
        name: "isLoading",
        type: "boolean",
        required: false,
        description: "Show loading state",
        defaultValue: "false",
      },
      {
        name: "loadingText",
        type: "string",
        required: false,
        description: "Text to show while loading",
      },
      {
        name: "leftIcon",
        type: "ReactNode",
        required: false,
        description: "Icon to show on the left",
      },
      {
        name: "rightIcon",
        type: "ReactNode",
        required: false,
        description: "Icon to show on the right",
      },
      {
        name: "disabled",
        type: "boolean",
        required: false,
        description: "Disable the button",
        defaultValue: "false",
      },
      {
        name: "fullWidth",
        type: "boolean",
        required: false,
        description: "Make button full width",
        defaultValue: "false",
      },
      {
        name: "onClick",
        type: "MouseEventHandler",
        required: false,
        description: "Click handler",
      },
    ],
    examples: [],
    entryPoint: "kovax-react/button",
  },
  {
    name: "Input",
    description: "Input component with validation, masks, and floating labels",
    category: "Forms",
    props: [
      {
        name: "variant",
        type: '"default" | "filled" | "outline"',
        required: false,
        description: "Visual style variant",
        defaultValue: "default",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        required: false,
        description: "Input size",
        defaultValue: "md",
      },
      {
        name: "colorScheme",
        type: "ColorName",
        required: false,
        description: "Color scheme for focus state",
        defaultValue: "primary",
      },
      {
        name: "isInvalid",
        type: "boolean",
        required: false,
        description: "Show invalid state",
        defaultValue: "false",
      },
      {
        name: "errorMessage",
        type: "string",
        required: false,
        description: "Error message to display",
      },
      {
        name: "isDisabled",
        type: "boolean",
        required: false,
        description: "Disable the input",
        defaultValue: "false",
      },
      {
        name: "placeholder",
        type: "string",
        required: false,
        description: "Placeholder text",
      },
      {
        name: "clearable",
        type: "boolean",
        required: false,
        description: "Show clear button",
        defaultValue: "false",
      },
      {
        name: "floatingLabel",
        type: "boolean",
        required: false,
        description: "Use floating label pattern",
        defaultValue: "false",
      },
      {
        name: "onChange",
        type: "ChangeEventHandler",
        required: false,
        description: "Change handler",
      },
    ],
    examples: [],
    entryPoint: "kovax-react/input",
  },
  {
    name: "Modal",
    description: "Modal dialog component with overlay and focus trap",
    category: "Overlays",
    props: [
      {
        name: "isOpen",
        type: "boolean",
        required: true,
        description: "Control modal visibility",
      },
      {
        name: "onClose",
        type: "() => void",
        required: true,
        description: "Close handler",
      },
      {
        name: "title",
        type: "ReactNode",
        required: false,
        description: "Modal title",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "xl"',
        required: false,
        description: "Modal size",
        defaultValue: "md",
      },
    ],
    examples: [],
    entryPoint: "kovax-react/overlays",
  },
  {
    name: "Tooltip",
    description: "Tooltip component for showing additional information",
    category: "Overlays",
    props: [
      {
        name: "content",
        type: "ReactNode",
        required: true,
        description: "Tooltip content",
      },
      {
        name: "placement",
        type: '"top" | "bottom" | "left" | "right"',
        required: false,
        description: "Tooltip placement",
        defaultValue: "top",
      },
    ],
    examples: [],
    entryPoint: "kovax-react/overlays",
  },
  {
    name: "ThemeProvider",
    description: "Theme provider with CSS variables and dark mode support",
    category: "Theme",
    props: [
      {
        name: "colorMode",
        type: '"light" | "dark" | "system"',
        required: false,
        description: "Controlled color mode",
      },
      {
        name: "defaultColorMode",
        type: '"light" | "dark" | "system"',
        required: false,
        description: "Default color mode",
        defaultValue: "system",
      },
      {
        name: "storageKey",
        type: "string | false",
        required: false,
        description: "LocalStorage key for persistence",
        defaultValue: "kovax-color-mode",
      },
      {
        name: "palettes",
        type: "{ light?: Partial<ThemePalette>, dark?: Partial<ThemePalette> }",
        required: false,
        description: "Custom palette overrides",
      },
    ],
    examples: [],
    entryPoint: "kovax-react",
  },
];

/**
 * Get component metadata by name
 * 
 * @param name - Component name (e.g., "Button", "Input")
 * @returns Component metadata or null if not found
 */
export function getComponentMetadata(name: string): ComponentMeta | null {
  return componentMetadata.find((c) => c.name.toLowerCase() === name.toLowerCase()) || null;
}

/**
 * Get all components, optionally filtered by category
 * 
 * @param category - Optional category filter (e.g., "Forms", "Overlays")
 * @returns Array of component metadata
 */
export function getAllComponents(category?: string): ComponentMeta[] {
  if (!category) return componentMetadata;
  return componentMetadata.filter(
    (c) => c.category.toLowerCase() === category.toLowerCase()
  );
}