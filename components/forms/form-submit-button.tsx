"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface FormSubmitButtonProps {
  loading?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function FormSubmitButton({
  loading = false,
  children = "Submit Application",
  className,
}: FormSubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={loading}
      className={cn(
        "mt-2 w-full bg-primary py-3 text-sm font-semibold tracking-wider uppercase text-white hover:bg-secondary",
        className
      )}
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {loading ? "Submitting..." : children}
    </Button>
  );
}
