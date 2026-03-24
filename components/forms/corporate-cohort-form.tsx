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

const countryOptions = [
  "Saudi Arabia",
  "UAE",
  "Qatar",
  "UK",
  "India",
  "Other",
];

const programmeOptions = [
  "Cybersecurity",
  "Project Management",
  "Cloud / AWS / Azure",
  "AI / Data Science",
  "Leadership",
  "Multiple / Custom",
];

export function CorporateCohortForm() {
  const { loading, submitForm } = useFormSubmit();
  const [terms, setTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const success = await submitForm({
      formType: "Corporate Cohort Admissions",
      name: data.contact as string,
      email: data.email as string,
      phone: data.phone as string,
      country: data.country as string,
      formData: data as Record<string, unknown>,
    });

    if (success) {
      (e.target as HTMLFormElement).reset();
      setTerms(false);
    }
  };

  return (
    <FormWrapper title="Corporate Cohort Quick Enquiry">
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <FormGroup label="Company Name" required>
            <Input name="company" required />
          </FormGroup>
          <FormGroup label="Country" required>
            <select
              name="country"
              required
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {countryOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Contact Name" required>
            <Input name="contact" required />
          </FormGroup>
          <FormGroup label="Role / HR Title" required>
            <Input name="role" required />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input type="email" name="email" required />
          </FormGroup>
          <FormGroup label="Phone" required>
            <Input type="tel" name="phone" required />
          </FormGroup>
          <FormGroup label="Number of Trainees" required>
            <Input type="number" name="trainees" required min={2} />
          </FormGroup>
          <FormGroup label="Preferred Programme" required>
            <select
              name="programme"
              required
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {programmeOptions.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Specific Requirements" fullWidth>
            <Textarea
              name="requirements"
              placeholder="Any specific topics, timelines, or requirements?"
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
              I confirm accuracy.{" "}
              <span className="text-red-500">*</span>
            </span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Cohort Enquiry
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
