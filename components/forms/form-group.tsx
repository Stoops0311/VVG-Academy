import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface FormGroupProps {
  label: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export function FormGroup({
  label,
  required = false,
  children,
  className,
  fullWidth = false,
}: FormGroupProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", fullWidth && "md:col-span-2", className)}>
      <Label className="text-[0.82rem] font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </Label>
      {children}
    </div>
  );
}
