import { Button } from "@mantine/core";

export type Option = { label: string; value: any };

interface IOptions {
  options: Array<Option>;
  onChange: (val: Option) => void;
  activeOption: null | Pick<Option, "value">;
}
export function Options({ options, onChange, activeOption }: IOptions) {
  return (
    <div style={{ display: "flex", flexDirection: "row", gap: "8px" }}>
      {options.map((opt) => (
        <Button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          variant={activeOption == opt.value ? "filled" : "outline"}
        >
          {opt.label}
        </Button>
      ))}
    </div>
  );
}
