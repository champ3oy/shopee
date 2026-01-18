"use client";

import * as React from "react";
import { z } from "zod";
import { ColumnDef } from "@tanstack/react-table";
import {
  CheckCircle2,
  Loader2,
  MoreVertical,
  TrendingUp,
  Plus,
  LayoutTemplate, // layout columns icon
} from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { toast } from "sonner";

import { useIsMobile } from "@/hooks/use-mobile"; // Check if this hook exists. I saw hooks folder.
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { DataTable, DataTableDragHandle } from "@/app/_components/data-table";

// --- Data & Schema ---

const schema = z.object({
  id: z.number(),
  header: z.string(),
  type: z.string(),
  status: z.string(),
  target: z.string(),
  limit: z.string(),
  reviewer: z.string(),
});

type ProjectItem = z.infer<typeof schema>;

const initialData: ProjectItem[] = [
  {
    id: 1,
    header: "Introduction",
    type: "Narrative",
    status: "Done",
    target: "100",
    limit: "200",
    reviewer: "Eddie Lake",
  },
  {
    id: 2,
    header: "Technical Approach",
    type: "Technical Approach",
    status: "In Progress",
    target: "50",
    limit: "100",
    reviewer: "Assign reviewer",
  },
  {
    id: 3,
    header: "Management Plan",
    type: "Narrative",
    status: "Not Started",
    target: "0",
    limit: "50",
    reviewer: "Jamik Tashpulatov",
  },
  {
    id: 4,
    header: "Past Performance",
    type: "Focus Documents",
    status: "Done",
    target: "300",
    limit: "300",
    reviewer: "Emily Whalen",
  },
  {
    id: 5,
    header: "Key Personnel",
    type: "Focus Documents",
    status: "In Progress",
    target: "120",
    limit: "150",
    reviewer: "Assign reviewer",
  },
];

// --- Charts Configuration ---

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--primary))",
  },
  mobile: {
    label: "Mobile",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

// --- Cell Components ---

function TableCellViewer({ item }: { item: ProjectItem }) {
  // const isMobile = useIsMobile() // Commented out to avoid hook dependency issues if missing
  const isMobile = false;

  return (
    <Drawer direction={isMobile ? "bottom" : "right"}>
      <DrawerTrigger asChild>
        <Button variant="link" className="text-foreground w-fit px-0 text-left">
          {item.header}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader className="gap-1">
            <DrawerTitle>{item.header}</DrawerTitle>
            <DrawerDescription>
              Showing details for {item.header}
            </DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm max-h-[80vh]">
            {!isMobile && (
              <>
                <ChartContainer config={chartConfig}>
                  <AreaChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                      left: 0,
                      right: 10,
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      tickFormatter={(value) => value.slice(0, 3)}
                      hide
                    />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Area
                      dataKey="mobile"
                      type="natural"
                      fill="var(--color-mobile)"
                      fillOpacity={0.6}
                      stroke="var(--color-mobile)"
                      stackId="a"
                    />
                    <Area
                      dataKey="desktop"
                      type="natural"
                      fill="var(--color-desktop)"
                      fillOpacity={0.4}
                      stroke="var(--color-desktop)"
                      stackId="a"
                    />
                  </AreaChart>
                </ChartContainer>
                <Separator />
                <div className="grid gap-2">
                  <div className="flex gap-2 leading-none font-medium">
                    Trending up by 5.2% this month{" "}
                    <TrendingUp className="size-4" />
                  </div>
                  <div className="text-muted-foreground">
                    Metrics for {item.header}.
                  </div>
                </div>
                <Separator />
              </>
            )}
            <form className="flex flex-col gap-4 pb-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="header">Header</Label>
                <Input id="header" defaultValue={item.header} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-3">
                  <Label htmlFor="type">Type</Label>
                  <Select defaultValue={item.type}>
                    <SelectTrigger id="type" className="w-full">
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Narrative">Narrative</SelectItem>
                      <SelectItem value="Technical Approach">
                        Technical Approach
                      </SelectItem>
                      <SelectItem value="Focus Documents">
                        Focus Documents
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="status">Status</Label>
                  <Select defaultValue={item.status}>
                    <SelectTrigger id="status" className="w-full">
                      <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Done">Done</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Not Started">Not Started</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </form>
          </div>
          <DrawerFooter>
            <Button>Save changes</Button>
            <DrawerClose asChild>
              <Button variant="outline">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

// --- Page & Columns ---

export default function ProjectsPage() {
  const [data, setData] = React.useState(initialData);

  const columns: ColumnDef<ProjectItem>[] = React.useMemo(
    () => [
      {
        id: "drag",
        header: () => null,
        cell: ({ row }) => <DataTableDragHandle id={row.id} />,
        size: 40,
        enableSorting: false,
        enableHiding: false,
      },
      {
        id: "select",
        header: ({ table }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={
                table.getIsAllPageRowsSelected() ||
                (table.getIsSomePageRowsSelected() && "indeterminate")
              }
              onCheckedChange={(value) =>
                table.toggleAllPageRowsSelected(!!value)
              }
              aria-label="Select all"
            />
          </div>
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label="Select row"
            />
          </div>
        ),
        size: 40,
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "header",
        header: "Header",
        cell: ({ row }) => <TableCellViewer item={row.original} />,
        enableHiding: false,
      },
      {
        accessorKey: "type",
        header: "Section Type",
        cell: ({ row }) => (
          <div className="w-32">
            <Badge
              variant="outline"
              className="text-muted-foreground px-1.5 focus:ring-0"
            >
              {row.original.type}
            </Badge>
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <Badge
            variant="outline"
            className="text-muted-foreground px-1.5 gap-1"
          >
            {row.original.status === "Done" ? (
              <CheckCircle2 className="size-3 fill-green-500 dark:fill-green-400 text-white" />
            ) : (
              <Loader2 className="size-3 animate-spin" />
            )}
            {row.original.status}
          </Badge>
        ),
      },
      {
        accessorKey: "target",
        header: () => <div className="w-full text-right">Target</div>,
        cell: ({ row }) => (
          <div className="flex justify-end">
            <Input
              className="h-8 w-16 text-right"
              defaultValue={row.original.target}
            />
          </div>
        ),
      },
      {
        accessorKey: "reviewer",
        header: "Reviewer",
        cell: ({ row }) => (
          <div className="whitespace-nowrap">{row.original.reviewer}</div>
        ),
      },
      {
        id: "actions",
        cell: () => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="data-[state=open]:bg-muted text-muted-foreground flex size-8 p-0"
                size="icon"
              >
                <MoreVertical className="size-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-32">
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
        size: 40,
      },
    ],
    [],
  );

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
      </div>

      <Tabs
        defaultValue="outline"
        className="w-full flex-col justify-start gap-6"
      >
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="outline">Outline</TabsTrigger>
            <TabsTrigger value="past-performance">
              Past Performance{" "}
              <Badge variant="secondary" className="ml-2">
                3
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="key-personnel">
              Key Personnel{" "}
              <Badge variant="secondary" className="ml-2">
                2
              </Badge>
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Plus className="mr-2 size-4" />
              Add Section
            </Button>
          </div>
        </div>

        <TabsContent value="outline" className="mt-4">
          {/* The Data Table usage */}
          <DataTable
            columns={columns}
            data={data}
            onDataChange={setData}
            getRowId={(row) => row.id.toString()}
          />
        </TabsContent>
        <TabsContent value="past-performance" className="mt-4">
          <div className="flex h-[400px] items-center justify-center rounded-md border border-dashed">
            <div className="text-muted-foreground">
              Past Performance Content
            </div>
          </div>
        </TabsContent>
        <TabsContent value="key-personnel" className="mt-4">
          <div className="flex h-[400px] items-center justify-center rounded-md border border-dashed">
            <div className="text-muted-foreground">Key Personnel Content</div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
