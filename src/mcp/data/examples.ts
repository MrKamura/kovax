import { ExampleMeta } from "../types";

/**
 * Built-in examples for common use cases
 */
export const examples: ExampleMeta[] = [
  {
    name: "basic-button",
    title: "Basic Button",
    description: "Simple button with different variants",
    category: "Actions",
    code: `import { Button } from "kovax-react";

export function ButtonExample() {
  return (
    <div>
      <Button variant="solid" color="primary">Primary</Button>
      <Button variant="outline" color="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}`,
    components: ["Button"],
    tags: ["button", "actions", "variants"],
  },
  {
    name: "button-with-icon",
    title: "Button with Icon",
    description: "Button with left or right icon",
    category: "Actions",
    code: `import { Button } from "kovax-react";
import { FiDownload, FiUpload } from "react-icons/fi";

export function IconButtonExample() {
  return (
    <div>
      <Button leftIcon={<FiDownload />}>Download</Button>
      <Button rightIcon={<FiUpload />}>Upload</Button>
    </div>
  );
}`,
    components: ["Button"],
    tags: ["button", "icon", "actions"],
  },
  {
    name: "loading-button",
    title: "Loading Button",
    description: "Button with loading state",
    category: "Actions",
    code: `import { Button } from "kovax-react";
import { useState } from "react";

export function LoadingButtonExample() {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
  };

  return (
    <Button 
      isLoading={isLoading} 
      loadingText="Saving..."
      onClick={handleClick}
    >
      Save
    </Button>
  );
}`,
    components: ["Button"],
    tags: ["button", "loading", "async"],
  },
  {
    name: "basic-input",
    title: "Basic Input",
    description: "Input with label and validation",
    category: "Forms",
    code: `import { Input, FormControl, FormLabel } from "kovax-react";

export function InputExample() {
  return (
    <FormControl>
      <FormLabel htmlFor="email">Email</FormLabel>
      <Input 
        id="email" 
        type="email" 
        placeholder="you@example.com"
      />
    </FormControl>
  );
}`,
    components: ["Input", "FormControl", "FormLabel"],
    tags: ["input", "form", "validation"],
  },
  {
    name: "input-with-error",
    title: "Input with Error",
    description: "Input showing validation error",
    category: "Forms",
    code: `import { Input, FormControl, FormLabel, FormError } from "kovax-react";

export function InputErrorExample() {
  return (
    <FormControl isInvalid>
      <FormLabel htmlFor="email">Email</FormLabel>
      <Input 
        id="email" 
        type="email"
        isInvalid
        errorMessage="Please enter a valid email"
      />
      <FormError>Please enter a valid email</FormError>
    </FormControl>
  );
}`,
    components: ["Input", "FormControl", "FormLabel", "FormError"],
    tags: ["input", "form", "error", "validation"],
  },
  {
    name: "login-form",
    title: "Login Form",
    description: "Complete login form with validation",
    category: "Forms",
    code: `"use client";

import { Button, Input, FormControl, FormLabel, VStack } from "kovax-react";
import { useState } from "react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login:", { email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <VStack gap={16}>
        <FormControl>
          <FormLabel htmlFor="email">Email</FormLabel>
          <Input 
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </FormControl>
        
        <FormControl>
          <FormLabel htmlFor="password">Password</FormLabel>
          <Input 
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FormControl>
        
        <Button type="submit" variant="solid" color="primary" fullWidth>
          Sign in
        </Button>
      </VStack>
    </form>
  );
}`,
    components: ["Button", "Input", "FormControl", "FormLabel", "VStack"],
    tags: ["form", "login", "authentication"],
  },
  {
    name: "modal-dialog",
    title: "Modal Dialog",
    description: "Modal with header, body, and footer",
    category: "Overlays",
    code: `import { Modal, Button, VStack } from "kovax-react";
import { useState } from "react";

export function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Confirm Action"
      >
        <VStack gap={16}>
          <p>Are you sure you want to proceed?</p>
          <div>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="solid" color="primary">
              Confirm
            </Button>
          </div>
        </VStack>
      </Modal>
    </>
  );
}`,
    components: ["Modal", "Button", "VStack"],
    tags: ["modal", "dialog", "overlay"],
  },
  {
    name: "tooltip",
    title: "Tooltip",
    description: "Tooltip on hover",
    category: "Overlays",
    code: `import { Tooltip } from "kovax-react";

export function TooltipExample() {
  return (
    <Tooltip content="This is a tooltip" placement="top">
      <span>Hover over me</span>
    </Tooltip>
  );
}`,
    components: ["Tooltip"],
    tags: ["tooltip", "overlay", "hover"],
  },
  {
    name: "theme-provider",
    title: "Theme Provider",
    description: "Setting up ThemeProvider with dark mode",
    category: "Theme",
    code: `"use client";

import { ThemeProvider, useColorMode } from "kovax-react";

function ColorModeToggle() {
  const { resolvedColorMode, toggleColorMode } = useColorMode();
  
  return (
    <button onClick={toggleColorMode}>
      {resolvedColorMode === "dark" ? "Light" : "Dark"}
    </button>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultColorMode="system">
      <ColorModeToggle />
      {children}
    </ThemeProvider>
  );
}`,
    components: ["ThemeProvider"],
    tags: ["theme", "dark-mode", "provider"],
  },
  {
    name: "design-tokens",
    title: "Using Design Tokens",
    description: "Accessing design tokens in components",
    category: "Theme",
    code: `import { colors, themeToken } from "kovax-react";

export function TokenExample() {
  return (
    <div style={{
      backgroundColor: colors.primary[500],
      padding: themeToken("spacing.md"),
      borderRadius: themeToken("borderRadius.md"),
      boxShadow: themeToken("shadow.md"),
    }}>
      Using design tokens
    </div>
  );
}`,
    components: [],
    tags: ["tokens", "theme", "styling"],
  },
];

/**
 * Search examples by query, component name, or tags
 * 
 * @param query - Search query (e.g., "form", "button", "modal")
 * @returns Array of matching examples
 */
export function searchExamples(query: string): ExampleMeta[] {
  const lowerQuery = query.toLowerCase();
  return examples.filter(
    (example) =>
      example.name.toLowerCase().includes(lowerQuery) ||
      example.title.toLowerCase().includes(lowerQuery) ||
      example.description.toLowerCase().includes(lowerQuery) ||
      example.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
      example.components.some((comp) => comp.toLowerCase().includes(lowerQuery))
  );
}

/**
 * Get a specific code example by name
 * 
 * @param name - Example name (e.g., "login-form", "basic-button")
 * @returns Example object or null if not found
 */
export function getExample(name: string): ExampleMeta | null {
  return examples.find((e) => e.name === name) || null;
}