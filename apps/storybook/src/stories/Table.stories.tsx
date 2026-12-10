import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  DataTable,
  Table,
  type DataTableColumn,
  type DataTableSortState,
} from "kovax-react";

type InvRow = {
  sku: string;
  product: string;
  qty: number;
};

const INV_ROWS: InvRow[] = [
  { sku: "KVX-100", product: "Switch panel", qty: 42 },
  { sku: "KVX-042", product: "Cable kit", qty: 18 },
  { sku: "KVX-017", product: "Wall bracket", qty: 7 },
];

const meta = {
  title: "Components/Table",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Primitives: Story = {
  render: () => (
    <Table.Root style={{ maxWidth: 480 }}>
      <Table variant="bordered" size="sm" striped stickyHeader={false}>
        <Table.Caption>Sales snapshot</Table.Caption>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Region</Table.Th>
            <Table.Th textAlign="right">Units</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          <Table.Tr>
            <Table.Td>EU</Table.Td>
            <Table.Td textAlign="right">120</Table.Td>
          </Table.Tr>
          <Table.Tr>
            <Table.Td>APAC</Table.Td>
            <Table.Td textAlign="right">84</Table.Td>
          </Table.Tr>
        </Table.Tbody>
        <Table.Tfoot>
          <Table.Tr>
            <Table.Th scope="row">Total</Table.Th>
            <Table.Td textAlign="right" style={{ fontWeight: 600 }}>
              204
            </Table.Td>
          </Table.Tr>
        </Table.Tfoot>
      </Table>
    </Table.Root>
  ),
};

export const DataTableSortable: Story = {
  render: function SortableDataTable() {
    const columns: DataTableColumn<InvRow>[] = [
      { id: "sku", header: "SKU", accessor: "sku", sortable: true },
      { id: "product", header: "Product", accessor: "product" },
      { id: "qty", header: "Qty", accessor: "qty", align: "right", sortable: true },
    ];
    const [sort, setSort] = useState<DataTableSortState | undefined>();

    const sorted = useMemo(() => {
      if (!sort) return INV_ROWS;
      const mult = sort.direction === "asc" ? 1 : -1;
      return [...INV_ROWS].sort((a, b) => {
        const av = a[sort.columnId as keyof InvRow];
        const bv = b[sort.columnId as keyof InvRow];
        if (typeof av === "number" && typeof bv === "number") return mult * (av - bv);
        return mult * String(av).localeCompare(String(bv));
      });
    }, [sort]);

    return (
      <DataTable<InvRow>
        caption="Inventory"
        columns={columns}
        data={sorted}
        sort={sort}
        onSortChange={setSort}
        getRowId={(row) => row.sku}
        variant="bordered"
        size="md"
        striped
        rootProps={{ style: { maxWidth: 560 } }}
      />
    );
  },
};
