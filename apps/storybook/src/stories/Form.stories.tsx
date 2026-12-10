import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Box,
  Button,
  FormControl,
  FormError,
  FormGroup,
  FormHelperText,
  FormLabel,
  HStack,
  Input,
  VStack,
} from "kovax-react";

const meta = {
  title: "Components/Form",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const FieldGroup: Story = {
  render: () => (
    <FormGroup style={{ maxWidth: 360 }}>
      <FormControl isRequired>
        <FormLabel htmlFor="sb-form-name">Name</FormLabel>
        <Input id="sb-form-name" placeholder="Ada Lovelace" />
        <FormHelperText>Display name on your profile.</FormHelperText>
      </FormControl>
      <FormControl isInvalid>
        <FormLabel htmlFor="sb-form-email">Email</FormLabel>
        <Input id="sb-form-email" type="email" defaultValue="bad@" aria-invalid />
        <FormError>Enter a valid email address.</FormError>
      </FormControl>
    </FormGroup>
  ),
};

export const ContactForm: Story = {
  render: () => (
    <Box
      as="form"
      maxW={440}
      w="100%"
      p={16}
      borderRadius="md"
      style={{ border: "1px solid var(--kx-secondary-200, #e2e8f0)" }}
      onSubmit={(e) => e.preventDefault()}
    >
      <VStack align="stretch" gap={16}>
        <FormControl isRequired>
          <FormLabel htmlFor="sb-contact-email">Email</FormLabel>
          <Input id="sb-contact-email" type="email" placeholder="you@example.com" />
          <FormHelperText>We&apos;ll only use this to reply.</FormHelperText>
        </FormControl>
        <FormControl>
          <FormLabel htmlFor="sb-contact-note">Note</FormLabel>
          <Input id="sb-contact-note" placeholder="Optional details" />
        </FormControl>
        <HStack gap={12} wrap="wrap">
          <Button type="submit">Send</Button>
          <Button type="reset" variant="outline" color="secondary">
            Reset
          </Button>
        </HStack>
      </VStack>
    </Box>
  ),
};
