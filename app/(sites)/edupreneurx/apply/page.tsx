"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { InfoBox } from "@/components/cards/info-box";
import { FormWrapper } from "@/components/forms/form-wrapper";
import { FormGrid } from "@/components/forms/form-grid";
import { FormGroup } from "@/components/forms/form-group";
import { FormSubmitButton } from "@/components/forms/form-submit-button";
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
import { useFormSubmit } from "@/hooks/use-form-submit";

const applicationTypes = [
  "CEO Programme — Individual Enrolment",
  "Institutional Affiliation Request",
  "Mentor / Faculty Application",
  "Corporate CEO Programme (Group)",
];

const countryOptions = [
  "Saudi Arabia",
  "UAE",
  "UK",
  "India",
  "Qatar",
  "Kuwait",
  "Other",
];

const revenueOptions = [
  "Pre-revenue (idea stage)",
  "$0 – $50K",
  "$50K – $250K",
  "$250K – $1M",
  "$1M+",
];

const formatOptions = [
  "Online (fully virtual)",
  "Hybrid (online + in-person)",
  "In-person (KSA/GCC)",
];

export default function ApplyPage() {
  const { loading, submitForm } = useFormSubmit();
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const success = await submitForm({
      formType: "EduPreneurX Application",
      firstName: data.firstName as string,
      lastName: data.lastName as string,
      email: data.email as string,
      phone: data.phone as string,
      country: data.country as string,
      formData: data as Record<string, unknown>,
    });

    if (success) {
      (e.target as HTMLFormElement).reset();
      setAgreed(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d0800,#1a0f02,#2a1705)] px-6 pb-10 pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(201,153,42,0.15),transparent_65%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[linear-gradient(90deg,#0d0800,var(--accent),#0E7C7B)]" />
        <div className="relative mx-auto max-w-[1300px]">
          <span className="mb-4 inline-block rounded border border-accent bg-accent/20 px-4 py-1 text-[0.68rem] font-semibold tracking-[3px] text-accent uppercase">
            CEO Programme · Institutional · Mentor Application
          </span>
          <h1 className="font-heading text-[2.2rem] font-bold leading-[1.1] text-white lg:text-[2.6rem]">
            Apply to <span className="text-accent">EduPreneurX</span>
          </h1>
        </div>
      </section>

      {/* Application Content */}
      <SectionWrapper>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr]">
          {/* Left — Info */}
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
              Application Types
            </p>
            <h2 className="font-heading text-[2.2rem] font-bold leading-tight text-primary">
              Who Should Apply?
            </h2>
            <div className="mt-4 flex flex-col gap-4">
              <FeatureCard
                icon=""
                title="CEO Programme — Individual"
                description="Aspiring entrepreneurs, startup founders, existing business owners who want formal accreditation for their entrepreneurial journey."
              />
              <FeatureCard
                icon=""
                title="Institutional Affiliation"
                description="Colleges, universities, and training institutes who want to deliver EduPreneurX programmes under licence to their students."
              />
              <FeatureCard
                icon=""
                title="Mentor / Faculty Application"
                description="Experienced business leaders, industry executives, and academic professionals who want to contribute to the EduPreneurX programme as mentors or guest faculty."
              />
            </div>
            <InfoBox variant="teal" className="mt-5">
              <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                Live EduPreneurX portal:{" "}
                <a
                  href="https://edupreneurx.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-secondary hover:underline"
                >
                  edupreneurx.com ↗
                </a>
              </p>
            </InfoBox>
          </div>

          {/* Right — Form */}
          <FormWrapper title="EduPreneurX Application Form">
            <form onSubmit={handleSubmit}>
              <FormGroup label="Application Type" required>
                <Select name="appType" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {applicationTypes.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormGroup>

              <h4 className="mt-6 mb-3 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
                Personal Details
              </h4>
              <FormGrid>
                <FormGroup label="First Name" required>
                  <Input name="firstName" required />
                </FormGroup>
                <FormGroup label="Last Name" required>
                  <Input name="lastName" required />
                </FormGroup>
                <FormGroup label="Email" required>
                  <Input type="email" name="email" required />
                </FormGroup>
                <FormGroup label="Phone / WhatsApp" required>
                  <Input type="tel" name="phone" required />
                </FormGroup>
                <FormGroup label="Country" required>
                  <Select name="country" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {countryOptions.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Current Role / Job Title">
                  <Input
                    name="role"
                    placeholder="CEO, Founder, Student, etc."
                  />
                </FormGroup>
                <FormGroup label="Company / Institution Name" fullWidth>
                  <Input
                    name="company"
                    placeholder="Current company or institution"
                  />
                </FormGroup>
              </FormGrid>

              <h4 className="mt-6 mb-3 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
                Your Entrepreneurial Background
              </h4>
              <FormGroup
                label="Describe your entrepreneurial journey or business idea"
                required
                fullWidth
              >
                <Textarea
                  name="journey"
                  required
                  placeholder="Tell us about your business, startup, idea, or entrepreneurial ambitions..."
                  className="min-h-[110px]"
                />
              </FormGroup>
              <FormGroup
                label="What is your specific goal from the EduPreneurX CEO Programme?"
                fullWidth
              >
                <Textarea
                  name="goal"
                  placeholder="What do you hope to achieve? What does success look like for you in 12 months?"
                />
              </FormGroup>
              <FormGrid>
                <FormGroup label="Current Annual Revenue (if existing business)">
                  <Select name="revenue">
                    <SelectTrigger>
                      <SelectValue placeholder="Select / N/A" />
                    </SelectTrigger>
                    <SelectContent>
                      {revenueOptions.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Preferred Programme Format">
                  <Select name="format">
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {formatOptions.map((f) => (
                        <SelectItem key={f} value={f}>
                          {f}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
              </FormGrid>

              <div className="mt-4 flex items-start gap-3">
                <Checkbox
                  id="terms"
                  checked={agreed}
                  onCheckedChange={(v) => setAgreed(v === true)}
                  className="mt-0.5"
                />
                <label
                  htmlFor="terms"
                  className="cursor-pointer text-[0.88rem] leading-snug text-muted-foreground"
                >
                  I agree to EduPreneurX terms and that the information provided
                  is accurate.{" "}
                  <span className="text-red-500">*</span>
                </label>
              </div>

              <FormSubmitButton loading={loading} className="mt-6">
                Submit Application
              </FormSubmitButton>
            </form>
          </FormWrapper>
        </div>
      </SectionWrapper>
    </>
  );
}
