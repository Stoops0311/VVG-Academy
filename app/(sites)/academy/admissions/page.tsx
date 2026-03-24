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
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FormWrapper } from "@/components/forms/form-wrapper";
import { FormGrid } from "@/components/forms/form-grid";
import { FormGroup } from "@/components/forms/form-group";
import { FormSubmitButton } from "@/components/forms/form-submit-button";
import { InfoBox } from "@/components/cards/info-box";
import { useFormSubmit } from "@/hooks/use-form-submit";

const steps = [
  {
    num: "1",
    title: "Choose Your Programme",
    description:
      "Browse the Programmes or Curriculum pages to identify the course that fits your goals.",
  },
  {
    num: "2",
    title: "Complete the Application",
    description:
      "Fill in the form below. All fields marked * are required. Takes approx. 10 minutes.",
  },
  {
    num: "3",
    title: "Assessment & Offer",
    description:
      "Our admissions team reviews your application and responds with an offer letter within 24–48 hours.",
  },
  {
    num: "4",
    title: "Enrolment & Induction",
    description:
      "Confirm your place, complete enrolment, and join our pre-course orientation programme.",
  },
];

const residenceCountries = [
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "United Kingdom",
  "India",
  "Pakistan",
  "Egypt",
  "Other",
];

const qualifications = [
  "High School / Secondary",
  "Diploma",
  "Bachelor's Degree",
  "Master's Degree",
  "MBA",
  "PhD / Doctorate",
  "Professional Certification",
];

const experienceLevels = [
  "Student / No experience",
  "0–2 years",
  "3–5 years",
  "6–10 years",
  "10+ years",
];

const programmes = [
  "Cybersecurity — CEH, CISSP, CompTIA Security+",
  "Data Centers — CDCP, CDCS, CDCE",
  "Project Management — PMP, PRINCE2, Agile",
  "Cloud & Networking — CCNA, AWS, Azure",
  "AI / ML & Data Science",
  "Business & Finance — Accounting, MBA Prep",
  "Entrepreneurship — EduPreneurX CEO Programme",
  "Renewable Energy",
  "Telecom & Infrastructure",
  "Corporate Leadership & Executive Development",
  "Multiple / Unsure — Please advise",
];

const deliveryModes = [
  "In-Person (KSA/GCC)",
  "Online / Virtual",
  "Hybrid (Online + In-Person)",
];

const startTimelines = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
];

const referralSources = [
  "Online Search",
  "Social Media",
  "Referral from colleague or friend",
  "Corporate / Employer Referral",
  "Government / HRDF",
  "LinkedIn",
  "Other",
];

export default function AdmissionsPage() {
  const { loading, submitForm } = useFormSubmit();
  const [showCorporate, setShowCorporate] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    await submitForm({
      formType: "Student Admissions",
      firstName: data.firstName as string,
      lastName: data.lastName as string,
      email: data.email as string,
      phone: data.phone as string,
      country: data.country as string,
      city: data.city as string,
      formData: data as Record<string, unknown>,
    });
  };

  return (
    <>
      <HeroSection
        badge="Open Enrolment · Online Application · Fast Response"
        title="Student Admissions"
        subtitle="Apply online for any VVG Academy programme. We accept individual students, corporate cohorts, and international applicants. Responses within 24–48 hours."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.5fr]">
          {/* Left: How to Apply */}
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
              Process
            </p>
            <h2 className="font-heading text-[2.2rem] font-bold leading-tight text-primary">
              How to Apply
            </h2>
            <div className="mt-5 flex flex-col gap-5">
              {steps.map((step) => (
                <div key={step.num} className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-sm font-bold text-primary">
                    {step.num}
                  </div>
                  <div>
                    <strong className="block text-[0.92rem] text-primary">
                      {step.title}
                    </strong>
                    <span className="text-[0.88rem] text-muted-foreground">
                      {step.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <InfoBox className="mt-6">
              <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                Corporate cohorts of 10+ students receive dedicated account
                management, custom scheduling, and group pricing. Contact us for
                a corporate training proposal.
              </p>
            </InfoBox>
          </div>

          {/* Right: Application Form */}
          <FormWrapper title="Student Application Form">
            <form onSubmit={handleSubmit}>
              {/* Personal Details */}
              <h4 className="mt-4 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
                Personal Details
              </h4>
              <FormGrid>
                <FormGroup label="First Name" required>
                  <Input name="firstName" required placeholder="First name" />
                </FormGroup>
                <FormGroup label="Last Name" required>
                  <Input name="lastName" required placeholder="Last name" />
                </FormGroup>
                <FormGroup label="Email Address" required>
                  <Input
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                  />
                </FormGroup>
                <FormGroup label="Phone / WhatsApp" required>
                  <Input
                    name="phone"
                    type="tel"
                    required
                    placeholder="+966 / +44 / +971..."
                  />
                </FormGroup>
                <FormGroup label="Date of Birth">
                  <Input name="dob" type="date" />
                </FormGroup>
                <FormGroup label="Nationality">
                  <Input
                    name="nationality"
                    placeholder="e.g. Saudi, British, Indian"
                  />
                </FormGroup>
                <FormGroup label="Country of Residence" required>
                  <Select name="country" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {residenceCountries.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="City">
                  <Input name="city" placeholder="Your city" />
                </FormGroup>
              </FormGrid>

              {/* Education & Experience */}
              <h4 className="mt-6 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
                Education &amp; Experience
              </h4>
              <FormGrid>
                <FormGroup label="Highest Qualification" required>
                  <Select name="qualification" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select qualification" />
                    </SelectTrigger>
                    <SelectContent>
                      {qualifications.map((q) => (
                        <SelectItem key={q} value={q}>
                          {q}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Years of Work Experience">
                  <Select name="experience">
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {experienceLevels.map((e) => (
                        <SelectItem key={e} value={e}>
                          {e}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Current Job Title / Role" fullWidth>
                  <Input
                    name="jobTitle"
                    placeholder="e.g. IT Engineer, Project Manager, Student"
                  />
                </FormGroup>
                <FormGroup
                  label="Current / Previous Employer or University"
                  fullWidth
                >
                  <Input
                    name="employer"
                    placeholder="Company or institution name"
                  />
                </FormGroup>
              </FormGrid>

              {/* Programme Selection */}
              <h4 className="mt-6 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
                Programme Selection
              </h4>
              <FormGrid>
                <FormGroup
                  label="Programme / Domain of Interest"
                  required
                  fullWidth
                >
                  <Select name="programme" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select programme" />
                    </SelectTrigger>
                    <SelectContent>
                      {programmes.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Preferred Delivery Mode">
                  <Select name="mode">
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {deliveryModes.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Preferred Start Timeline">
                  <Select name="startTime">
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {startTimelines.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Is this for a corporate group?" fullWidth>
                  <Select
                    name="isCorporate"
                    defaultValue="No"
                    onValueChange={(val) => setShowCorporate(val === "Yes")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="No">
                        No — Individual enrolment
                      </SelectItem>
                      <SelectItem value="Yes">
                        Yes — Corporate cohort (10+ students)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </FormGroup>
                {showCorporate && (
                  <FormGroup label="Company Name" fullWidth>
                    <Input
                      name="companyName"
                      placeholder="Company name (if corporate)"
                    />
                  </FormGroup>
                )}
              </FormGrid>

              {/* Additional Information */}
              <h4 className="mt-6 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
                Additional Information
              </h4>
              <FormGroup
                label="Why do you want to join VVG Academy?"
                fullWidth
              >
                <Textarea
                  name="motivation"
                  placeholder="Tell us about your goals and how this programme will help you..."
                />
              </FormGroup>
              <FormGroup label="How did you hear about us?" fullWidth>
                <Select name="referral">
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {referralSources.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormGroup>

              {/* Terms & Newsletter */}
              <div className="mt-4 flex flex-col gap-3">
                <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
                  <Checkbox name="terms" required className="mt-0.5" />
                  <span>
                    I confirm the information provided is accurate and I agree to
                    VVG Academy&apos;s terms.{" "}
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-2 text-[0.88rem] text-muted-foreground">
                  <Checkbox name="newsletter" className="mt-0.5" />
                  <span>
                    I&apos;d like to receive programme updates and news from VVG
                    Academy.
                  </span>
                </label>
              </div>

              <FormSubmitButton loading={loading}>
                Submit Application
              </FormSubmitButton>
            </form>
          </FormWrapper>
        </div>
      </SectionWrapper>
    </>
  );
}
