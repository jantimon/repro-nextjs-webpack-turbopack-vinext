import { styled } from "@yak/react";
import { breakpoints, spacing, visuallyHidden } from "@example/theme";
import { Chip, Select } from "@example/ui";
import type { OrderStatus } from "./accountData";

type StatusFilter = OrderStatus | "all";

type OrderFiltersProps = {
  years: number[];
  year: string;
  onYearChange: (year: string) => void;
  status: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
};

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "On the way" },
  { value: "delivered", label: "Delivered" },
  { value: "returned", label: "Returned" },
];

export function OrderFilters({
  years,
  year,
  onYearChange,
  status,
  onStatusChange,
}: OrderFiltersProps) {
  const yearOptions = [
    { value: "all", label: "All years" },
    ...years.map((value) => ({ value: String(value), label: String(value) })),
  ];

  return (
    <Wrapper>
      <Legend>Filter orders</Legend>
      <Select label="Year" value={year} options={yearOptions} onChange={onYearChange} />
      {statusOptions.map((option) => (
        <Chip
          key={option.value}
          selected={status === option.value}
          onClick={() => onStatusChange(option.value)}
        >
          {option.label}
        </Chip>
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.fieldset`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: ${spacing.sm};
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;

  ${breakpoints.md} {
    gap: ${spacing.md};
  }
`;

const Legend = styled.legend`
  ${visuallyHidden};
`;
