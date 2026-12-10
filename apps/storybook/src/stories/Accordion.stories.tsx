import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion, Collapsible, Text } from "kovax-react";

const meta = {
  title: "Components/Accordion",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const CollapsibleBasic: Story = {
  render: () => (
    <Collapsible.Root style={{ maxWidth: 420 }}>
      <Collapsible.Trigger>Show details</Collapsible.Trigger>
      <Collapsible.Content>
        <Text size="sm">One trigger and one panel — good for FAQs or filters.</Text>
      </Collapsible.Content>
    </Collapsible.Root>
  ),
};

export const Single: Story = {
  render: () => (
    <Accordion.Root type="single" defaultValue="one" style={{ maxWidth: 420 }}>
      <Accordion.Item value="one">
        <Accordion.Header>
          <Accordion.Trigger>First section</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text size="sm">Only one section stays open.</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="two">
        <Accordion.Header>
          <Accordion.Trigger>Second section</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text size="sm">Try ArrowDown when focus is on a trigger.</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion.Root type="multiple" defaultValue={["a", "b"]} style={{ maxWidth: 420 }}>
      <Accordion.Item value="a">
        <Accordion.Header>
          <Accordion.Trigger>Section A</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text size="sm">Multiple panels can stay open.</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="b">
        <Accordion.Header>
          <Accordion.Trigger>Section B</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text size="sm">Toggle independently.</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  ),
};
