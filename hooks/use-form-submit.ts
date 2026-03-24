"use client";

import { useState } from "react";
import { toast } from "sonner";

interface SubmissionData {
  formType: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  email: string;
  phone: string;
  country?: string;
  city?: string;
  formData: Record<string, unknown>;
}

interface UseFormSubmitReturn {
  loading: boolean;
  refNumber: string | null;
  submitForm: (data: SubmissionData) => Promise<boolean>;
}

export function useFormSubmit(): UseFormSubmitReturn {
  const [loading, setLoading] = useState(false);
  const [refNumber, setRefNumber] = useState<string | null>(null);

  const submitForm = async (_data: SubmissionData): Promise<boolean> => {
    setLoading(true);
    try {
      // Generate a reference number client-side for now
      // In production, this would use Convex mutation
      const ref = `VVG-${Date.now()}`;
      setRefNumber(ref);

      // Simulate submission delay
      await new Promise((resolve) => setTimeout(resolve, 1200));

      toast.success("Application Submitted Successfully!", {
        description: `Your reference number is ${ref}. Please save this for your records.`,
        duration: 8000,
      });

      setLoading(false);
      return true;
    } catch {
      toast.error("Submission Failed", {
        description: "Please try again or contact us directly.",
      });
      setLoading(false);
      return false;
    }
  };

  return { loading, refNumber, submitForm };
}
