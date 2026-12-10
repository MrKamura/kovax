import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination, Text, VStack } from "kovax-react";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: function BasicPagination() {
    const [page, setPage] = useState(1);
    return (
      <VStack gap={12} align="stretch">
        <Pagination page={page} pageCount={24} onPageChange={setPage} aria-label="Results" />
        <Text size="sm">Current page: {page}</Text>
      </VStack>
    );
  },
};

export const OutlineSmall: Story = {
  render: function OutlinePagination() {
    const [page, setPage] = useState(3);
    return (
      <Pagination
        page={page}
        pageCount={50}
        onPageChange={setPage}
        variant="outline"
        size="sm"
        aria-label="Compact pager"
      />
    );
  },
};

export const SiblingWindow: Story = {
  render: function SiblingsPagination() {
    const [page, setPage] = useState(12);
    return (
      <Pagination
        page={page}
        pageCount={80}
        onPageChange={setPage}
        siblingCount={2}
        aria-label="Wide window"
      />
    );
  },
};

export const Disabled: Story = {
  args: {
    page: 4,
    pageCount: 10,
    onPageChange: () => undefined,
    disabled: true,
    "aria-label": "Loading",
  },
};
