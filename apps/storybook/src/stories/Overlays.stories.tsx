import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Button,
  Dialog,
  HStack,
  Modal,
  Popover,
  Text,
  Tooltip,
  useToast,
  VStack,
} from "kovax-react";

const meta = {
  title: "Components/Overlays",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const TooltipBasic: Story = {
  render: () => (
    <Tooltip content="Commit saves your draft locally." placement="top">
      <Button type="button" variant="outline" color="secondary">
        Hover me
      </Button>
    </Tooltip>
  ),
};

export const TooltipPlacements: Story = {
  render: () => (
    <HStack gap={12} wrap="wrap">
      {(["top", "bottom", "left", "right"] as const).map((placement) => (
        <Tooltip key={placement} content={placement} placement={placement}>
          <Button type="button" variant="outline" color="secondary">
            {placement}
          </Button>
        </Tooltip>
      ))}
    </HStack>
  ),
};

export const PopoverMenu: Story = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger>
        <Button type="button" variant="outline" color="secondary">
          Open popover
        </Button>
      </Popover.Trigger>
      <Popover.Content placement="bottom-start">
        <VStack align="stretch" gap={8}>
          <Text size="sm">Edit</Text>
          <Text size="sm">Duplicate</Text>
          <Text size="sm">Archive</Text>
        </VStack>
      </Popover.Content>
    </Popover.Root>
  ),
};

export const ModalConfirm: Story = {
  render: () => (
    <Modal.Root>
      <Modal.Trigger>
        <Button type="button" variant="outline" color="secondary">
          Discard draft
        </Button>
      </Modal.Trigger>
      <Modal.Content size="sm">
        <Modal.Header>
          <Modal.Title>Discard draft?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Modal.Description>Unsaved changes will be lost.</Modal.Description>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>
            <Button type="button" variant="outline" color="secondary">
              Cancel
            </Button>
          </Modal.Close>
          <Modal.Close>
            <Button type="button" variant="solid" color="primary">
              Discard
            </Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  ),
};

export const DialogBasic: Story = {
  render: function DialogStory() {
    const [open, setOpen] = useState(false);
    return (
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger>
          <Button type="button" variant="outline" color="primary">
            Open dialog
          </Button>
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Example dialog</Dialog.Title>
          <Dialog.Description>
            Focus stays inside until you press Escape, click the backdrop, or close.
          </Dialog.Description>
          <Dialog.Close>
            <Button type="button" variant="solid" color="primary">
              Done
            </Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
    );
  },
};

export const ToastVariants: Story = {
  render: function ToastStory() {
    const { toast, dismissAll } = useToast();
    return (
      <VStack align="flex-start" gap={12}>
        <HStack gap={12} wrap="wrap">
          <Button
            type="button"
            variant="outline"
            color="secondary"
            onClick={() =>
              toast({
                title: "Saved",
                description: "Draft stored locally.",
                variant: "success",
                durationSeconds: 4,
              })
            }
          >
            Success
          </Button>
          <Button
            type="button"
            variant="outline"
            color="secondary"
            onClick={() =>
              toast({
                title: "Network lag",
                variant: "warning",
                durationSeconds: 5,
              })
            }
          >
            Warning
          </Button>
          <Button
            type="button"
            variant="outline"
            color="secondary"
            onClick={() =>
              toast({
                title: "Payment failed",
                variant: "error",
                durationSeconds: 6,
              })
            }
          >
            Error
          </Button>
          <Button type="button" variant="ghost" color="secondary" onClick={() => dismissAll()}>
            Dismiss all
          </Button>
        </HStack>
      </VStack>
    );
  },
};
