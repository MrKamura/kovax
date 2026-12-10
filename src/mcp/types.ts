/**
 * MCP Server types for Kovax React library
 */

export interface ComponentProp {
  name: string;
  type: string;
  required: boolean;
  description?: string;
  defaultValue?: string;
}

export interface ComponentExample {
  name: string;
  description: string;
  code: string;
}

export interface ComponentMeta {
  name: string;
  description: string;
  category: string;
  props: ComponentProp[];
  examples: ComponentExample[];
  entryPoint: string;
  docs?: string;
}

export interface TokenMeta {
  path: string;
  value: string | number;
  type: string;
  description?: string;
}

export interface TokenCategory {
  name: string;
  description: string;
  tokens: TokenMeta[];
}

export interface ExampleMeta {
  name: string;
  title: string;
  description: string;
  category: string;
  code: string;
  components: string[];
  tags: string[];
}

export interface DocMeta {
  id: string;
  title: string;
  path: string;
  content: string;
  tags: string[];
}