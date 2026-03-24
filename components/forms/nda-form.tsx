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
import { useFormSubmit } from "@/hooks/use-form-submit";

const countries = ["Saudi Arabia", "UAE", "Qatar", "UK", "India", "Other"];

const documentTypes = [
  { value: "NDA", label: "NDA — Non-Disclosure Agreement" },
  { value: "MOU", label: "MOU — Memorandum of Understanding" },
  { value: "Principal Agreement", label: "Principal Agreement (binding partnership contract)" },
  { value: "IP Agreement", label: "IP & Brand Usage Agreement" },
  { value: "NISA Framework", label: "NISA License Framework Documentation" },
];

const urgencyOptions = [
  "Urgent (within 48 hours)",
  "This week",
  "Within 2 weeks",
  "No rush",
];

const partnershipTypes = [
  "Proposal A (College Agreement)",
  "Proposal B (Joint Venture)",
  "Investment",
  "University Partnership",
  "Product Partnership",
  "Other",
];

export function NdaForm() {
  const { loading, submitForm } = useFormSubmit();
  const [country, setCountry] = useState("");
  const [documents, setDocuments] = useState<string[]>([]);
  const [urgency, setUrgency] = useState("");
  const [partnershipType, setPartnershipType] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "NDA / Contract Request",
      email: data.email as string,
      phone: data.phone as string,
      formData: { ...data, country, documents, urgency, partnershipType, termsAccepted },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setCountry("");
      setDocuments([]);
      setUrgency("");
      setPartnershipType("");
      setTermsAccepted(false);
    }
  };

  return (
    <FormWrapper title="NDA / Contract Request Form">
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <FormGroup label="Full Name" required>
            <Input name="name" required />
          </FormGroup>
          <FormGroup label="Designation" required>
            <Input name="designation" required />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required />
          </FormGroup>
          <FormGroup label="Phone / WhatsApp" required>
            <Input name="phone" type="tel" required />
          </FormGroup>
          <FormGroup label="Organisation / Company">
            <Input name="org" />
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
          <FormCheckGroup
            label="Document Required *"
            options={documentTypes}
            selected={documents}
            onChange={setDocuments}
          />
          <FormGroup label="Context / Purpose" required fullWidth>
            <Textarea name="context" required placeholder="Briefly describe the partnership context and why you require these legal documents..." />
          </FormGroup>
          <FormGroup label="Urgency">
            <Select value={urgency} onValueChange={setUrgency}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {urgencyOptions.map((u) => (
                  <SelectItem key={u} value={u}>{u}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Partnership Type">
            <Select value={partnershipType} onValueChange={setPartnershipType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {partnershipTypes.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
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
            <span>I confirm the information is accurate. <span className="text-red-500">*</span></span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit NDA Request
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
