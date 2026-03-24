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
import { useFormSubmit } from "@/hooks/use-form-submit";

const enquiryTypes = [
  "WBG Membership",
  "Investment Opportunity",
  "Corporate Partnership",
  "Education / VVG Academy",
  "Technology Platform",
  "General",
];

export function WbgContactForm() {
  const { loading, submitForm } = useFormSubmit();
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [enquiryType, setEnquiryType] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!termsAccepted) return;

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const success = await submitForm({
      formType: "WBG Corporate Enquiry",
      name: data.name as string,
      email: data.email as string,
      phone: data.phone as string,
      formData: {
        designation: data.designation,
        company: data.company,
        enquiryType,
        message: data.message,
      },
    });

    if (success) {
      (e.target as HTMLFormElement).reset();
      setTermsAccepted(false);
      setEnquiryType("");
    }
  };

  return (
    <FormWrapper title="Corporate / Business Enquiry">
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <FormGroup label="Name" required>
            <Input name="name" required placeholder="Full name" />
          </FormGroup>
          <FormGroup label="Designation" required>
            <Input name="designation" required placeholder="Job title" />
          </FormGroup>
          <FormGroup label="Email" required>
            <Input name="email" type="email" required placeholder="Email address" />
          </FormGroup>
          <FormGroup label="Phone" required>
            <Input name="phone" type="tel" required placeholder="Phone number" />
          </FormGroup>
          <FormGroup label="Company / Organisation" fullWidth>
            <Input name="company" placeholder="Company name" />
          </FormGroup>
          <FormGroup label="Enquiry Type" fullWidth>
            <Select value={enquiryType} onValueChange={setEnquiryType}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {enquiryTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormGroup>
          <FormGroup label="Message" required fullWidth>
            <Textarea
              name="message"
              required
              placeholder="Your message..."
              className="min-h-[110px]"
            />
          </FormGroup>
        </FormGrid>

        <label className="mt-4 flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
          <Checkbox
            checked={termsAccepted}
            onCheckedChange={(checked) => setTermsAccepted(checked === true)}
            className="mt-0.5"
          />
          <span>
            I confirm accuracy. <span className="text-red-500">*</span>
          </span>
        </label>

        <FormSubmitButton loading={loading} className="mt-4">
          Send Enquiry
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
