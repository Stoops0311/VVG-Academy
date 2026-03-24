"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

interface FormCheckGroupProps {
  label: string;
  options: Option[];
  selected: string[];
  onChange: (selected: string[]) => void;
  className?: string;
}

export function FormCheckGroup({
  label,
  options,
  selected,
  onChange,
  className,
}: FormCheckGroupProps) {
  return (
    <div className={cn("md:col-span-2", className)}>
      <Label className="mb-2 block text-[0.82rem] font-medium text-foreground">
        {label}
      </Label>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {options.map((opt) => (
          <label
            key={opt.value}
            className="flex cursor-pointer items-center gap-2 rounded border border-border px-3 py-2 text-[0.82rem] transition-colors hover:bg-muted"
          >
            <Checkbox
              checked={selected.includes(opt.value)}
              onCheckedChange={(checked) => {
                if (checked) {
                  onChange([...selected, opt.value]);
                } else {
                  onChange(selected.filter((v) => v !== opt.value));
                }
              }}
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}
