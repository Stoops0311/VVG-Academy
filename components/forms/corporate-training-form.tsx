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

const countries = ["Saudi Arabia", "UAE", "Qatar", "Kuwait", "UK", "India", "Other"];
const companySizes = ["1–50 employees", "51–250", "251–1000", "1000+"];
const deliveryModes = [
  "On-site (at our company premises)",
  "At VVG Academy facility",
  "Online / Virtual",
  "Hybrid",
];
const budgetRanges = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "To be discussed",
];
const hrdfOptions = [
  "Yes — HRDF approved",
  "Yes — applying for HRDF",
  "No",
  "Unsure — please advise",
];

const programmes = [
  { value: "Cybersecurity", label: "Cybersecurity (CEH, CISSP, Security+)" },
  { value: "Project Management", label: "Project Management (PMP, PRINCE2, Agile)" },
  { value: "Cloud", label: "Cloud & Networking (AWS, Azure, CCNA)" },
  { value: "AI", label: "AI / Data Science" },
  { value: "Leadership", label: "Executive Leadership & Management" },
  { value: "Data Centers", label: "Data Centers (CDCP)" },
  { value: "Entrepreneurship", label: "Entrepreneurship / CEO Programme" },
  { value: "Custom", label: "Custom Programme (describe below)" },
];

export function CorporateTrainingForm() {
  const { loading, submitForm } = useFormSubmit();
  const [country, setCountry] = useState("");
  const [size, setSize] = useState("");
  const [mode, setMode] = useState("");
  const [budget, setBudget] = useState("");
  const [hrdf, setHrdf] = useState("");
  const [selectedProgrammes, setSelectedProgrammes] = useState<string[]>([]);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "Corporate Training Agreement",
      email: data.email as string,
      phone: data.phone as string,
      formData: { ...data, country, size, mode, budget, hrdf, programmes: selectedProgrammes, termsAccepted },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setCountry("");
      setSize("");
      setMode("");
      setBudget("");
      setHrdf("");
      setSelectedProgrammes([]);
      setTermsAccepted(false);
    }
  };

  return (
    <FormWrapper title="Corporate Training Request Form">
      <form onSubmit={handleSubmit}>
        <FormSectionTitle>Organisation</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Company Name" required>
            <Input name="company" required />
          </FormGroup>
          <FormGroup label="Industry">
            <Input name="industry" placeholder="Technology, Finance, Government, etc." />
          </FormGroup>
          <FormGroup label="Company Size">
            <Select value={size} onValueChange={setSize}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {companySizes.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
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
          <FormGroup label="HR / Training Contact Name" required>
            <Input name="contactName" required />
          </FormGroup>
          <FormGroup label="Designation">
            <Input name="designation" placeholder="HR Manager, L&D Director, etc." />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required />
          </FormGroup>
          <FormGroup label="Phone" required>
            <Input name="phone" type="tel" required />
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Training Requirements</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Number of Trainees" required>
            <Input name="trainees" type="number" required min={1} placeholder="e.g. 25" />
          </FormGroup>
          <FormGroup label="Preferred Delivery Mode" required>
            <Select value={mode} onValueChange={setMode} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {deliveryModes.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormCheckGroup
            label="Programmes Required *"
            options={programmes}
            selected={selectedProgrammes}
            onChange={setSelectedProgrammes}
          />
          <FormGroup label="Specific Training Objectives" fullWidth>
            <Textarea name="objectives" placeholder="What skills should trainees develop? What business outcomes are you targeting?" />
          </FormGroup>
          <FormGroup label="Preferred Start Date">
            <Input name="startDate" type="date" />
          </FormGroup>
          <FormGroup label="Approximate Budget Range">
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {budgetRanges.map((b) => (
                  <SelectItem key={b} value={b}>{b}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="HRDF / Government Subsidy?" fullWidth>
            <Select value={hrdf} onValueChange={setHrdf}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {hrdfOptions.map((h) => (
                  <SelectItem key={h} value={h}>{h}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
        </FormGrid>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              required
            />
            <span>I confirm accuracy. I understand this is a training enquiry, not a binding order. <span className="text-red-500">*</span></span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Corporate Training Request
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
