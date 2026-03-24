"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { FormWrapper } from "@/components/forms/form-wrapper";
import { FormGrid } from "@/components/forms/form-grid";
import { FormGroup } from "@/components/forms/form-group";
import { FormSubmitButton } from "@/components/forms/form-submit-button";
import { useFormSubmit } from "@/hooks/use-form-submit";

const scholarshipTypes = [
  "Merit-Based",
  "Need-Based Bursary",
  "HRDF (Saudi Nationals)",
  "WBG Sponsorship",
];

export function ScholarshipForm() {
  const { loading, submitForm } = useFormSubmit();
  const [terms, setTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const success = await submitForm({
      formType: "Scholarship Application",
      name: data.name as string,
      email: data.email as string,
      phone: data.phone as string,
      formData: data as Record<string, unknown>,
    });

    if (success) {
      (e.target as HTMLFormElement).reset();
      setTerms(false);
    }
  };

  return (
    <FormWrapper title="Scholarship Application Form">
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <FormGroup label="Full Name" required>
            <Input name="name" required />
          </FormGroup>
          <FormGroup label="Nationality" required>
            <Input name="nationality" required />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input type="email" name="email" required />
          </FormGroup>
          <FormGroup label="Phone" required>
            <Input type="tel" name="phone" required />
          </FormGroup>
          <FormGroup label="Scholarship Type" required>
            <select
              name="type"
              required
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {scholarshipTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Programme Applying For">
            <Input name="programme" />
          </FormGroup>
          <FormGroup label="Personal Statement" required fullWidth>
            <Textarea
              name="statement"
              required
              className="min-h-[130px]"
              placeholder="Why do you deserve this scholarship? What are your goals? How will this qualification impact your career and your community?"
            />
          </FormGroup>
          <FormGroup label="Academic / Professional Achievements" fullWidth>
            <Textarea
              name="achievements"
              placeholder="List relevant achievements, awards, or experience..."
            />
          </FormGroup>
        </FormGrid>

        <div className="mt-6">
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-muted-foreground">
            <Checkbox
              checked={terms}
              onCheckedChange={(v) => setTerms(v === true)}
              required
              className="mt-0.5"
            />
            <span>
              I confirm all information is truthful and accurate.{" "}
              <span className="text-red-500">*</span>
            </span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Scholarship Application
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
