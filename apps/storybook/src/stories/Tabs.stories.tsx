import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, Text, VStack } from "kovax-react";

const meta = {
  title: "Components/Tabs",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => (
    <VStack align="stretch" gap={16} style={{ maxWidth: 420 }}>
      <Tabs.Root defaultValue="overview">
        <Tabs.List>
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview">
          <Text size="sm">High-level summary.</Text>
        </Tabs.Content>
        <Tabs.Content value="details">
          <Text size="sm">Extended content stays mounted when hidden.</Text>
        </Tabs.Content>
      </Tabs.Root>
    </VStack>
  ),
};

export const Controlled: Story = {
  render: function ControlledTabs() {
    const [tab, setTab] = useState("settings");
    return (
      <VStack align="stretch" gap={12} style={{ maxWidth: 420 }}>
        <Tabs.Root value={tab} onValueChange={setTab}>
          <Tabs.List>
            <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
            <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
            <Tabs.Trigger value="billing" disabled>
              Billing
            </Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="profile">
            <Text size="sm">Profile panel (controlled).</Text>
          </Tabs.Content>
          <Tabs.Content value="settings">
            <Text size="sm">Settings panel.</Text>
          </Tabs.Content>
          <Tabs.Content value="billing">
            <Text size="sm">Billing panel.</Text>
          </Tabs.Content>
        </Tabs.Root>
        <Text size="xs">Active: {tab}</Text>
      </VStack>
    );
  },
};

export const TopIndicator: Story = {
  render: () => (
    <Tabs.Root defaultValue="one" indicatorPosition="top" indicatorTransitionMs={260}>
      <Tabs.List>
        <Tabs.Trigger value="one">Summary</Tabs.Trigger>
        <Tabs.Trigger value="two">Activity</Tabs.Trigger>
        <Tabs.Trigger value="three">Files</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="one">
        <Text size="sm">Indicator rail sits above the labels.</Text>
      </Tabs.Content>
      <Tabs.Content value="two">
        <Text size="sm">Activity stream.</Text>
      </Tabs.Content>
      <Tabs.Content value="three">
        <Text size="sm">Attachments.</Text>
      </Tabs.Content>
    </Tabs.Root>
  ),
};
