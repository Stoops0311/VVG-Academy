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

const countries = ["Saudi Arabia", "UAE", "UK", "India", "USA", "Other"];

const partnershipTypes = [
  { value: "Reseller", label: "Reseller / Distributor of VVG/WBG Products" },
  { value: "Integrator", label: "Technology Integrator (integrate our APIs/platforms)" },
  { value: "White Label", label: "White Label Partner" },
  { value: "Product Integration", label: "Propose your product for VVG/WBG ecosystem integration" },
  { value: "Training Content", label: "Training Content Provider" },
];

const productOptions = [
  { value: "WBG Platform", label: "WBG Platform (Global Business Network)" },
  { value: "Pixel Prism", label: "Pixel Prism (AI Marketing)" },
  { value: "eEdu", label: "eEdu (Education Platform)" },
  { value: "RBRS", label: "RBRS (Remote Back Office Solutions)" },
  { value: "Site Monitoring", label: "Site Monitoring Platform" },
  { value: "ZARS", label: "ZARS Global" },
  { value: "VVG Academy LMS", label: "VVG Academy LMS" },
];

export function ProductPartnerForm() {
  const { loading, submitForm } = useFormSubmit();
  const [country, setCountry] = useState("");
  const [types, setTypes] = useState<string[]>([]);
  const [products, setProducts] = useState<string[]>([]);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const success = await submitForm({
      formType: "Product Partnership",
      email: data.email as string,
      phone: data.phone as string,
      formData: { ...data, country, partnershipTypes: types, products, termsAccepted },
    });
    if (success) {
      (e.target as HTMLFormElement).reset();
      setCountry("");
      setTypes([]);
      setProducts([]);
      setTermsAccepted(false);
    }
  };

  return (
    <FormWrapper title="Product Partner Application Form">
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <FormGroup label="Company Name" required>
            <Input name="company" required />
          </FormGroup>
          <FormGroup label="Industry / Sector">
            <Input name="sector" placeholder="IT, EdTech, SaaS, Telecom..." />
          </FormGroup>
          <FormGroup label="Contact Name" required>
            <Input name="contact" required />
          </FormGroup>
          <FormGroup label="Role">
            <Input name="role" />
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
          <FormGroup label="Website">
            <Input name="website" type="url" placeholder="https://..." />
          </FormGroup>
          <FormCheckGroup
            label="Partnership Type *"
            options={partnershipTypes}
            selected={types}
            onChange={setTypes}
          />
          <FormCheckGroup
            label="Products / Platforms of Interest"
            options={productOptions}
            selected={products}
            onChange={setProducts}
          />
          <FormGroup label="Describe your product / service and proposed partnership value" fullWidth>
            <Textarea name="description" required placeholder="What do you bring to the partnership? How does it complement VVG/WBG?" />
          </FormGroup>
        </FormGrid>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              required
            />
            <span>I confirm accuracy and agree to initial discussion terms. <span className="text-red-500">*</span></span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Product Partner Application
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
