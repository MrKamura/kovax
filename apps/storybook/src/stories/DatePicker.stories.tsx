import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  DatePicker,
  DateRangePicker,
  FormControl,
  FormLabel,
  Text,
  VStack,
  type DateRange,
} from "kovax-react";
import { enUS } from "react-day-picker/locale";

const meta = {
  title: "Components/Date picker",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const SingleDate: Story = {
  render: function SingleDatePicker() {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 4, 12));
    return (
      <VStack align="stretch" gap={12} style={{ maxWidth: 320 }}>
        <DatePicker
          selected={date}
          onSelect={setDate}
          placeholder="Pick a date"
          fullWidth
          calendarProps={{ locale: enUS, defaultMonth: date }}
        />
        <Text size="sm">Selected: {date ? date.toLocaleDateString() : "none"}</Text>
      </VStack>
    );
  },
};

export const DateRange: Story = {
  render: function RangePicker() {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 5, 1),
      to: new Date(2026, 5, 8),
    });
    return (
      <VStack align="stretch" gap={12} style={{ maxWidth: 320 }}>
        <DateRangePicker
          selected={range}
          onSelect={setRange}
          placeholder="Select range"
          fullWidth
          calendarProps={{ locale: enUS, defaultMonth: range?.from }}
        />
        <Text size="sm">
          {range?.from && range?.to
            ? `${range.from.toLocaleDateString()} – ${range.to.toLocaleDateString()}`
            : "No range selected"}
        </Text>
      </VStack>
    );
  },
};

export const DateTime: Story = {
  render: function DateTimePicker() {
    const [date, setDate] = useState<Date | undefined>(
      new Date(2026, 4, 12, 10, 30),
    );
    return (
      <FormControl style={{ maxWidth: 320 }}>
        <FormLabel>Appointment</FormLabel>
        <DatePicker
          variant="datetime"
          selected={date}
          onSelect={setDate}
          placeholder="Date and time"
          applyLabel="Apply"
          fullWidth
          calendarProps={{ locale: enUS, defaultMonth: date }}
        />
      </FormControl>
    );
  },
};
