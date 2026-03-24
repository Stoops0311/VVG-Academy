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

const instTypes = [
  "College",
  "University",
  "Training Institute",
  "Polytechnic",
  "Government Training Body",
  "Corporate Academy",
];

const countries = [
  "Saudi Arabia", "UAE", "Qatar", "Kuwait",
  "Bahrain", "Oman", "UK", "India", "Pakistan", "Egypt", "Other",
];

const programmes = [
  { value: "Cybersecurity", label: "Cybersecurity" },
  { value: "Project Management", label: "Project Management (PMP/PRINCE2)" },
  { value: "Cloud", label: "Cloud & Networking" },
  { value: "AI", label: "AI / Data Science" },
  { value: "EduPreneurX", label: "EduPreneurX CEO Programme" },
  { value: "Data Centers", label: "Data Centers" },
  { value: "Business", label: "Business & Finance" },
  { value: "All", label: "All Programmes (Full Affiliation)" },
];

export function CollegeAffiliationForm() {
  const { loading, submitForm } = useFormSubmit();
  const [instType, setInstType] = useState("");
  const [country, setCountry] = useState("");
  const [selectedProgrammes, setSelectedProgrammes] = useState<string[]>([]);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "College Affiliation",
      email: data.email as string,
      phone: data.phone as string,
      formData: { ...data, instType, country, programmes: selectedProgrammes, termsAccepted },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setInstType("");
      setCountry("");
      setSelectedProgrammes([]);
      setTermsAccepted(false);
    }
  };

  return (
    <FormWrapper title="College / Training Institute Affiliation Application">
      <form onSubmit={handleSubmit}>
        <FormSectionTitle>Institution Details</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Institution Name" required>
            <Input name="name" required />
          </FormGroup>
          <FormGroup label="Type" required>
            <Select value={instType} onValueChange={setInstType} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {instTypes.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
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
          <FormGroup label="City">
            <Input name="city" />
          </FormGroup>
          <FormGroup label="Full Address" fullWidth>
            <Input name="address" />
          </FormGroup>
          <FormGroup label="Website">
            <Input name="website" type="url" placeholder="https://..." />
          </FormGroup>
          <FormGroup label="Year Founded">
            <Input name="founded" type="number" min={1900} max={2025} />
          </FormGroup>
          <FormGroup label="Total Enrolled Students">
            <Input name="students" placeholder="Current annual student count" />
          </FormGroup>
          <FormGroup label="Existing Accreditations">
            <Input name="accreditations" placeholder="List any current accreditations (NISA, TVTC, etc.)" />
          </FormGroup>
          <FormGroup label="Available Facilities" fullWidth>
            <Textarea name="facilities" placeholder="Classrooms, computer labs, internet, AV, library..." />
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Contact Person</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Full Name" required>
            <Input name="contactName" required />
          </FormGroup>
          <FormGroup label="Role / Designation" required>
            <Input name="contactRole" required />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required />
          </FormGroup>
          <FormGroup label="Phone / WhatsApp" required>
            <Input name="phone" type="tel" required />
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Affiliation Interest</FormSectionTitle>
        <FormCheckGroup
          label="Which VVG programmes would you like to deliver?"
          options={programmes}
          selected={selectedProgrammes}
          onChange={setSelectedProgrammes}
        />

        <FormGroup label="Additional Comments" fullWidth className="mt-4">
          <Textarea name="comments" placeholder="Anything else you'd like us to know about your institution..." />
        </FormGroup>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              required
            />
            <span>I confirm accuracy and agree to VVG Academy affiliation terms. <span className="text-red-500">*</span></span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Affiliation Application
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
