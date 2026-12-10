import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  FormControl,
  FormError,
  FormLabel,
  Select,
  VStack,
} from "kovax-react";

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OutlineSmall: Story = {
  render: () => (
    <Select variant="outline" size="sm" colorScheme="primary" defaultValue="" style={{ maxWidth: 280 }}>
      <option value="">Choose…</option>
      <option value="a">Option A</option>
      <option value="b">Option B</option>
    </Select>
  ),
};

export const FilledMedium: Story = {
  render: () => (
    <Select variant="filled" size="md" colorScheme="secondary" defaultValue="md" style={{ maxWidth: 280 }}>
      <option value="sm">Small</option>
      <option value="md">Medium</option>
      <option value="lg">Large</option>
    </Select>
  ),
};

export const WithFormControl: Story = {
  render: () => (
    <FormControl isRequired isInvalid style={{ maxWidth: 320 }}>
      <FormLabel htmlFor="sb-select-region">Region</FormLabel>
      <Select id="sb-select-region" defaultValue="">
        <option value="">Select region</option>
        <option value="eu">Europe</option>
        <option value="apac">APAC</option>
        <option value="na">North America</option>
      </Select>
      <FormError>Region is required.</FormError>
    </FormControl>
  ),
};

export const Variants: Story = {
  render: () => (
    <VStack align="stretch" gap={12} style={{ maxWidth: 320 }}>
      <Select variant="outline" defaultValue="outline">
        <option value="outline">Outline</option>
        <option value="b">Option B</option>
      </Select>
      <Select variant="filled" defaultValue="filled">
        <option value="filled">Filled</option>
      </Select>
      <Select variant="flushed" defaultValue="flushed">
        <option value="flushed">Flushed</option>
      </Select>
    </VStack>
  ),
};
