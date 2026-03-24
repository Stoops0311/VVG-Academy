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

const countries = ["Saudi Arabia", "UAE", "Qatar", "Kuwait", "UK", "USA", "India", "Other"];

const investorTypes = [
  "Individual Angel Investor",
  "Institutional Investor / Fund",
  "Family Office",
  "Corporate Strategic Investor",
  "Government / Sovereign Fund",
  "Promoter / Business Development",
];

const tiers = [
  "Seed Partner ($1,000+ — 5% revenue share)",
  "Growth Partner ($50,000 — 15% revenue share)",
  "Scale Partner ($200,000+ — 25% revenue share)",
  "Custom / To be discussed",
];

const focusAreas = [
  { value: "VVG Academy", label: "VVG Academy (Education & Certification)" },
  { value: "EduPreneurX", label: "EduPreneurX CEO Institute" },
  { value: "WBG Platform", label: "World Business Groups Platform ($33M Fund)" },
  { value: "eEdu", label: "eEdu Platform ($40M Fund)" },
  { value: "RBRS", label: "RBRS Solutions ($40M Fund)" },
  { value: "NTT Groups", label: "NTT Groups (Pre-IPO Shares)" },
];

const horizonOptions = [
  "1–2 years (short term)",
  "3–5 years (medium term)",
  "5–7 years (long term)",
  "Ongoing partnership",
];

const roiOptions = [
  "Conservative (15–30%)",
  "Moderate (50–100%)",
  "Aggressive (100–400%)",
  "Partnership/strategic over ROI",
];

export function InvestorForm() {
  const { loading, submitForm } = useFormSubmit();
  const [country, setCountry] = useState("");
  const [investorType, setInvestorType] = useState("");
  const [tier, setTier] = useState("");
  const [focus, setFocus] = useState<string[]>([]);
  const [horizon, setHorizon] = useState("");
  const [roi, setRoi] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "Investor / Promoter Registration",
      email: data.email as string,
      phone: data.phone as string,
      formData: { ...data, country, investorType, tier, focusAreas: focus, horizon, roi, termsAccepted },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setCountry("");
      setInvestorType("");
      setTier("");
      setFocus([]);
      setHorizon("");
      setRoi("");
      setTermsAccepted(false);
    }
  };

  return (
    <FormWrapper title="Investor / Promoter Registration Form">
      <form onSubmit={handleSubmit}>
        <FormSectionTitle>Personal / Corporate Details</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Full Name" required>
            <Input name="name" required />
          </FormGroup>
          <FormGroup label="Role / Title" required>
            <Input name="title" required placeholder="Individual Investor, Fund Manager, etc." />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required />
          </FormGroup>
          <FormGroup label="Phone / WhatsApp" required>
            <Input name="phone" type="tel" required />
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
          <FormGroup label="Company / Fund Name (if applicable)" fullWidth>
            <Input name="company" placeholder="Investment fund, family office, or company name" />
          </FormGroup>
        </FormGrid>

        <FormSectionTitle>Investment Details</FormSectionTitle>
        <FormGrid>
          <FormGroup label="Investor Type" required>
            <Select value={investorType} onValueChange={setInvestorType} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {investorTypes.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Investment Tier Interest" required>
            <Select value={tier} onValueChange={setTier} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {tiers.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormCheckGroup
            label="Investment Focus Areas"
            options={focusAreas}
            selected={focus}
            onChange={setFocus}
          />
          <FormGroup label="Investment Horizon">
            <Select value={horizon} onValueChange={setHorizon}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {horizonOptions.map((h) => (
                  <SelectItem key={h} value={h}>{h}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Expected ROI Expectation">
            <Select value={roi} onValueChange={setRoi}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {roiOptions.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Background & Investment Rationale" fullWidth>
            <Textarea name="background" placeholder="Briefly describe your investment background and why you're interested in VVG Academy / WBG..." />
          </FormGroup>
        </FormGrid>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              required
            />
            <span>I confirm accuracy. I understand this is an expression of interest, not a binding commitment. <span className="text-red-500">*</span></span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Investor Registration
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
