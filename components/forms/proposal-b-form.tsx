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
import { FormSubmitButton } from "@/components/forms/form-submit-button";
import { FormSectionTitle } from "@/components/forms/form-section-title";
import { useFormSubmit } from "@/hooks/use-form-submit";

const countries = ["Saudi Arabia", "UAE", "Qatar", "Kuwait", "UK", "Other"];
const licenceOptions = ["Yes — Active", "Yes — Can Convert", "No — New Application"];
const investmentRanges = [
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000+",
  "To be discussed",
];
const ownershipOptions = [
  "50/50 Joint Venture",
  "VVG Majority (60/40)",
  "Partner Majority (40/60)",
  "To be negotiated",
];

export function ProposalBForm() {
  const { loading, submitForm } = useFormSubmit();
  const [country, setCountry] = useState("");
  const [hasLicence, setHasLicence] = useState("");
  const [investment, setInvestment] = useState("");
  const [ownership, setOwnership] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [ndaRequested, setNdaRequested] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "Proposal B — Joint Venture",
      email: data.email as string,
      phone: data.phone as string,
      formData: { ...data, country, hasLicence, investment, ownership, termsAccepted, ndaRequested },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setCountry("");
      setHasLicence("");
      setInvestment("");
      setOwnership("");
      setTermsAccepted(false);
      setNdaRequested(false);
    }
  };

  return (
    <FormWrapper title="Proposal B — Joint Venture Application">
      <form onSubmit={handleSubmit}>
        <FormSectionTitle>Entity &amp; Investor Details</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Applicant Full Name" required>
            <Input name="name" required />
          </FormGroup>
          <FormGroup label="Position / Title" required>
            <Input name="title" required />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required />
          </FormGroup>
          <FormGroup label="Phone / WhatsApp" required>
            <Input name="phone" type="tel" required />
          </FormGroup>
          <FormGroup label="Nationality">
            <Input name="nationality" />
          </FormGroup>
          <FormGroup label="Country of Residence">
            <Select value={country} onValueChange={setCountry}>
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
          <FormGroup label="Existing Company / Organisation (if applicable)" fullWidth>
            <Input name="existingCompany" placeholder="Name of your existing business (if any)" />
          </FormGroup>
          <FormGroup label="Existing NISA / MISA Licence?">
            <Select value={hasLicence} onValueChange={setHasLicence}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {licenceOptions.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Proposed JV Entity Name">
            <Input name="jvName" placeholder="e.g. VVG Academy Saudi Arabia" />
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Investment &amp; Commitment</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Proposed Initial Capital Contribution" required>
            <Select value={investment} onValueChange={setInvestment} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select approximate range" />
              </SelectTrigger>
              <SelectContent>
                {investmentRanges.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Preferred Ownership Split">
            <Select value={ownership} onValueChange={setOwnership}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select preference" />
              </SelectTrigger>
              <SelectContent>
                {ownershipOptions.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Do you have access to physical facilities / premises?" fullWidth>
            <Textarea name="facilities" placeholder="Describe available facilities, location, size, and readiness..." />
          </FormGroup>
          <FormGroup label="Describe your local market networks and relationships" fullWidth>
            <Textarea name="networks" placeholder="Government connections, corporate relationships, community presence, student pipeline..." />
          </FormGroup>
          <FormGroup label="Strategic Rationale — Why a JV with VVG Academy?" fullWidth>
            <Textarea name="rationale" required placeholder="Describe your vision for the joint venture and what you bring to the partnership..." />
          </FormGroup>
        </FormGrid>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              required
            />
            <span>I confirm accuracy and agree to VVG Academy terms. <span className="text-red-500">*</span></span>
          </label>
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={ndaRequested}
              onCheckedChange={(checked) => setNdaRequested(checked as boolean)}
            />
            <span>I request an NDA to be sent before detailed discussions.</span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Proposal B Application
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
