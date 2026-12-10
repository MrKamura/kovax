import type { Meta, StoryObj } from "@storybook/react-vite";
import { Box, HStack, Skeleton, Text, VStack, themeToken } from "kovax-react";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <HStack gap={16} align="flex-end" wrap="wrap">
      <Skeleton variant="pulse" width={140} height={20} />
      <Skeleton variant="shimmer" width={140} height={20} />
      <Skeleton variant="none" width={140} height={20} />
    </HStack>
  ),
};

export const Shapes: Story = {
  render: () => (
    <HStack gap={16} align="center" wrap="wrap">
      <Skeleton shape="rectangle" width={120} height={16} />
      <Skeleton shape="rounded" width={120} height={40} />
      <Skeleton shape="circle" width={48} height={48} />
    </HStack>
  ),
};

export const TextLines: Story = {
  render: () => (
    <VStack gap={8} align="stretch" style={{ maxWidth: 320 }}>
      <Skeleton text variant="pulse" />
      <Skeleton text variant="shimmer" />
      <Skeleton text variant="pulse" style={{ width: "72%" }} />
    </VStack>
  ),
};

export const CardPlaceholder: Story = {
  render: () => (
    <Box
      style={{
        maxWidth: 360,
        padding: themeToken("spacing.md"),
        borderRadius: themeToken("borderRadius.md"),
        border: `1px solid ${themeToken("secondary.200")}`,
        backgroundColor: themeToken("secondary.50"),
      }}
    >
      <HStack gap={12} align="flex-start">
        <Skeleton shape="circle" width={44} height={44} variant="shimmer" />
        <VStack gap={8} align="stretch" style={{ flex: 1, minWidth: 0 }}>
          <Skeleton width="55%" height={14} variant="shimmer" />
          <Skeleton text variant="pulse" />
          <Skeleton text variant="pulse" style={{ width: "80%" }} />
        </VStack>
      </HStack>
      <Text size="xs" style={{ marginTop: themeToken("spacing.sm") }}>
        Loading card layout
      </Text>
    </Box>
  ),
};
