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

const courseDomains = [
  { value: "Cybersecurity", label: "Cybersecurity (CEH, CISSP)" },
  { value: "Data Centers", label: "Data Centers (CDCP, CDCS)" },
  { value: "Project Management", label: "Project Management (PMP, PRINCE2)" },
  { value: "Cloud", label: "Cloud & Networking (CCNA, AWS, Azure)" },
  { value: "AI", label: "AI / ML & Data Science" },
  { value: "Entrepreneurship", label: "Entrepreneurship & EduPreneurX CEO Programme" },
  { value: "Business", label: "Business & Finance" },
  { value: "Telecom", label: "Telecom & Infrastructure" },
];

const institutionTypes = [
  "Training Institute",
  "College",
  "University",
  "Corporate Training Centre",
  "Government Training Body",
  "Other",
];

const countries = [
  "Saudi Arabia", "UAE", "Qatar", "Kuwait",
  "Bahrain", "Oman", "UK", "India", "Egypt", "Other",
];

const nisaOptions = [
  "Yes — Active",
  "Yes — Expired / Under Renewal",
  "No — Not yet",
  "In Progress",
];

const launchOptions = [
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "6–12 months",
];

export function ProposalAForm() {
  const { loading, submitForm } = useFormSubmit();
  const [domains, setDomains] = useState<string[]>([]);
  const [instType, setInstType] = useState("");
  const [country, setCountry] = useState("");
  const [nisaLicence, setNisaLicence] = useState("");
  const [launchTime, setLaunchTime] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [ndaRequested, setNdaRequested] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "Proposal A — College Agreement",
      email: data.email as string,
      phone: data.phone as string,
      formData: { ...data, domains, instType, country, nisaLicence, launchTime, termsAccepted, ndaRequested },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setDomains([]);
      setInstType("");
      setCountry("");
      setNisaLicence("");
      setLaunchTime("");
      setTermsAccepted(false);
      setNdaRequested(false);
    }
  };

  return (
    <FormWrapper title="Proposal A — College Agreement Application">
      <form onSubmit={handleSubmit}>
        <FormSectionTitle>Organisation Details</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Institution Name" required>
            <Input name="institutionName" required placeholder="Full legal name of your institution" />
          </FormGroup>
          <FormGroup label="Institution Type" required>
            <Select value={instType} onValueChange={setInstType} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {institutionTypes.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Year Established">
            <Input name="yearEst" type="number" placeholder="e.g. 2010" min={1900} max={2025} />
          </FormGroup>
          <FormGroup label="Current Student Capacity">
            <Input name="capacity" placeholder="e.g. 200 students/year" />
          </FormGroup>
          <FormGroup label="Address / Location" required fullWidth>
            <Input name="address" required placeholder="Full address including city and country" />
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
          <FormGroup label="Website">
            <Input name="website" type="url" placeholder="https://..." />
          </FormGroup>
          <FormGroup label="Trade Licence / Registration No.">
            <Input name="regNo" placeholder="Business registration number" />
          </FormGroup>
          <FormGroup label="Existing NISA / TVTC Licence?">
            <Select value={nisaLicence} onValueChange={setNisaLicence}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {nisaOptions.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Primary Contact</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Contact Full Name" required>
            <Input name="contactName" required />
          </FormGroup>
          <FormGroup label="Position / Title" required>
            <Input name="contactTitle" required placeholder="CEO, Director, Principal..." />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required />
          </FormGroup>
          <FormGroup label="Phone / WhatsApp" required>
            <Input name="phone" type="tel" required />
          </FormGroup>
          <FormGroup label="LinkedIn or Professional Profile" fullWidth>
            <Input name="linkedin" type="url" placeholder="https://linkedin.com/in/..." />
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Partnership Details</FormSectionTitle>
        <FormGrid>
          <FormCheckGroup
            label="Which course domains are you most interested in delivering? *"
            options={courseDomains}
            selected={domains}
            onChange={setDomains}
          />
          <FormGroup label="Expected First-Batch Size">
            <Input name="batchSize" placeholder="e.g. 20–30 students" />
          </FormGroup>
          <FormGroup label="Expected Launch Timeline">
            <Select value={launchTime} onValueChange={setLaunchTime}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {launchOptions.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Describe your existing facilities and infrastructure" fullWidth>
            <Textarea name="facilities" placeholder="Number of classrooms, computer labs, internet connectivity, AV equipment, etc." />
          </FormGroup>
          <FormGroup label="Describe your local market reach and student recruitment capabilities" fullWidth>
            <Textarea name="marketReach" placeholder="Current student base, marketing channels, corporate relationships, government connections..." />
          </FormGroup>
          <FormGroup label="Why do you want to partner with VVG Academy?" fullWidth>
            <Textarea name="motivation" required placeholder="Please describe your strategic rationale..." />
          </FormGroup>
        </FormGrid>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              required
            />
            <span>I confirm information is accurate and agree to VVG Academy terms. <span className="text-red-500">*</span></span>
          </label>
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={ndaRequested}
              onCheckedChange={(checked) => setNdaRequested(checked as boolean)}
            />
            <span>I request an NDA before proceeding to detailed discussions.</span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Proposal A Application
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
