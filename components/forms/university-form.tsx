"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormWrapper } from "@/components/forms/form-wrapper";
import { FormGrid } from "@/components/forms/form-grid";
import { FormGroup } from "@/components/forms/form-group";
import { FormCheckGroup } from "@/components/forms/form-check-group";
import { FormSubmitButton } from "@/components/forms/form-submit-button";
import { FormSectionTitle } from "@/components/forms/form-section-title";
import { useFormSubmit } from "@/hooks/use-form-submit";

const countries = [
  "United Kingdom", "USA", "Germany", "France",
  "Australia", "Saudi Arabia", "UAE", "India", "Other",
];

const partnershipModels = [
  { value: "Dual Certification", label: "Dual Certification — students earn both university degree credit and VVG certification" },
  { value: "Credit Recognition", label: "Credit Recognition — VVG courses recognised as credit towards university programmes" },
  { value: "Curriculum Co-development", label: "Curriculum Co-development — joint design of new programmes" },
  { value: "Student Exchange", label: "Student / Faculty Exchange Programme" },
  { value: "Research Collaboration", label: "Research Collaboration" },
];

export function UniversityForm() {
  const { loading, submitForm } = useFormSubmit();
  const [country, setCountry] = useState("");
  const [models, setModels] = useState<string[]>([]);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "University Partnership",
      email: data.email as string,
      phone: data.phone as string || "",
      formData: { ...data, country, partnershipModels: models, termsAccepted },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setCountry("");
      setModels([]);
      setTermsAccepted(false);
    }
  };

  return (
    <FormWrapper title="University Partnership Application">
      <form onSubmit={handleSubmit}>
        <FormSectionTitle>University Details</FormSectionTitle>
        <FormGrid>
          <FormGroup label="University Name" required>
            <Input name="name" required />
          </FormGroup>
          <FormGroup label="Country" required>
            <Select value={country} onValueChange={setCountry} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Website" required>
            <Input name="website" type="url" required placeholder="https://..." />
          </FormGroup>
          <FormGroup label="Ranking (if applicable)">
            <Input name="ranking" placeholder="e.g. QS World Top 200" />
          </FormGroup>
          <FormGroup label="Faculties / Departments Relevant to Partnership" fullWidth>
            <Input name="faculties" placeholder="e.g. Computer Science, Business School, Engineering..." />
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Contact &amp; Partnership Type</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Contact Name" required>
            <Input name="contactName" required />
          </FormGroup>
          <FormGroup label="Role">
            <Input name="contactRole" placeholder="Dean, VP Partnerships, etc." />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required />
          </FormGroup>
          <FormGroup label="Phone">
            <Input name="phone" type="tel" />
          </FormGroup>
          <FormCheckGroup
            label="Proposed Partnership Model"
            options={partnershipModels}
            selected={models}
            onChange={setModels}
          />
          <FormGroup label="Additional Information" fullWidth>
            <Textarea name="info" placeholder="Describe your interest in partnering with VVG Academy..." />
          </FormGroup>
        </FormGrid>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              required
            />
            <span>I confirm accuracy and agree to initial partnership discussion terms. <span className="text-red-500">*</span></span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Partnership Request
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
