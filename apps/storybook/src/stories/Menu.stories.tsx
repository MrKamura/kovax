import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Menu, Text, themeToken, VStack } from "kovax-react";

const meta = {
  title: "Components/Menu",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => (
    <Menu.Root>
      <Menu.Trigger>
        <Button type="button" variant="outline" color="secondary">
          Actions
        </Button>
      </Menu.Trigger>
      <Menu.Content placement="bottom-start">
        <Menu.Item onSelect={() => undefined}>
          <Text size="sm">Edit</Text>
        </Menu.Item>
        <Menu.Item onSelect={() => undefined}>
          <Text size="sm">Duplicate</Text>
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item disabled>
          <Text size="sm">Unavailable</Text>
        </Menu.Item>
        <Menu.Item onSelect={() => undefined}>
          <Text size="sm" style={{ color: themeToken("error.600") }}>
            Delete
          </Text>
        </Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Controlled: Story = {
  render: function ControlledMenu() {
    const [open, setOpen] = useState(false);
    const [last, setLast] = useState("—");
    return (
      <VStack align="flex-start" gap={12}>
        <Menu.Root open={open} onOpenChange={setOpen}>
          <Menu.Trigger>
            <Button type="button" variant="outline" color="primary">
              Controlled ({open ? "open" : "closed"})
            </Button>
          </Menu.Trigger>
          <Menu.Content placement="bottom-start">
            <Menu.Item onSelect={() => setLast("Profile")}>
              <Text size="sm">Profile</Text>
            </Menu.Item>
            <Menu.Item onSelect={() => setLast("Billing")}>
              <Text size="sm">Billing</Text>
            </Menu.Item>
            <Menu.Separator />
            <Menu.Item
              onSelect={() => {
                setLast("Closed");
                setOpen(false);
              }}
            >
              <Text size="sm">Close programmatically</Text>
            </Menu.Item>
          </Menu.Content>
        </Menu.Root>
        <Text size="sm">Last selection: {last}</Text>
      </VStack>
    );
  },
};

export const SameWidth: Story = {
  render: () => (
    <Menu.Root>
      <Menu.Trigger>
        <Button type="button" variant="outline" color="secondary">
          Wide trigger — same width panel
        </Button>
      </Menu.Trigger>
      <Menu.Content placement="bottom-start" sameWidth>
        <Menu.Item onSelect={() => undefined}>
          <Text size="sm">Compact row</Text>
        </Menu.Item>
        <Menu.Item onSelect={() => undefined}>
          <Text size="sm">Another action</Text>
        </Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};
