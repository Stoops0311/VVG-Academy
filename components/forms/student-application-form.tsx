"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { FormWrapper } from "@/components/forms/form-wrapper";
import { FormGrid } from "@/components/forms/form-grid";
import { FormGroup } from "@/components/forms/form-group";
import { FormSubmitButton } from "@/components/forms/form-submit-button";
import { useFormSubmit } from "@/hooks/use-form-submit";

const countryOptions = [
  "Saudi Arabia",
  "UAE",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "UK",
  "India",
  "Pakistan",
  "Egypt",
  "USA",
  "Other",
];

const qualificationOptions = [
  "High School",
  "Diploma",
  "Bachelor's",
  "Master's",
  "MBA",
  "PhD",
  "Professional Cert Only",
];

const experienceOptions = [
  "Student / No experience",
  "0–2 years",
  "3–5 years",
  "6–10 years",
  "10+ years",
];

const programmeOptions = [
  {
    group: "Cybersecurity",
    items: [
      "CEH — Certified Ethical Hacker",
      "CISSP",
      "CompTIA Security+",
      "SOC Analyst",
    ],
  },
  {
    group: "Project Management",
    items: [
      "PMP — Project Management Professional",
      "PRINCE2 Foundation",
      "PRINCE2 Practitioner",
      "Agile Scrum Master (CSM)",
    ],
  },
  {
    group: "Cloud & Networking",
    items: ["CCNA", "AWS Solutions Architect", "Microsoft Azure Administrator"],
  },
  {
    group: "Data Centers",
    items: ["CDCP — Data Center Professional", "CDCS"],
  },
  {
    group: "AI & Data Science",
    items: ["AI/ML Fundamentals", "Data Science (Python)", "Deep Learning"],
  },
  {
    group: "Entrepreneurship",
    items: [
      "EduPreneurX CEO Programme",
      "Startup Strategy Bootcamp",
      "Business Planning & Launch",
    ],
  },
  {
    group: "Business & Finance",
    items: ["Accounting Fundamentals", "MBA Preparation", "Financial Analysis"],
  },
  {
    group: "Other",
    items: [
      "Telecom Engineering",
      "Renewable Energy",
      "Executive Leadership",
      "Multiple / Unsure — Please advise",
    ],
  },
];

const modeOptions = ["Online / Virtual", "In-Person (KSA/GCC)", "Hybrid"];
const startOptions = ["ASAP", "Within 1 month", "1–3 months", "3–6 months"];
const scholarshipOptions = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes — Merit based" },
  { value: "HRDF", label: "Yes — HRDF (Saudi)" },
  { value: "Need", label: "Yes — Need based" },
];
const referralOptions = [
  "Google Search",
  "Social Media",
  "Colleague / Friend",
  "Employer",
  "LinkedIn",
  "Government / HRDF",
];

export function StudentApplicationForm() {
  const { loading, submitForm } = useFormSubmit();
  const [terms, setTerms] = useState(false);
  const [news, setNews] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const success = await submitForm({
      formType: "Student Application — Admissions Portal",
      firstName: data.firstName as string,
      lastName: data.lastName as string,
      email: data.email as string,
      phone: data.phone as string,
      country: data.country as string,
      formData: data as Record<string, unknown>,
    });

    if (success) {
      (e.target as HTMLFormElement).reset();
      setTerms(false);
      setNews(false);
    }
  };

  return (
    <FormWrapper title="Application Form">
      <form onSubmit={handleSubmit}>
        <h3 className="mt-4 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
          Personal Details
        </h3>
        <FormGrid>
          <FormGroup label="First Name" required>
            <Input name="firstName" required />
          </FormGroup>
          <FormGroup label="Last Name" required>
            <Input name="lastName" required />
          </FormGroup>
          <FormGroup label="Email Address" required>
            <Input type="email" name="email" required />
          </FormGroup>
          <FormGroup label="Phone / WhatsApp" required>
            <Input type="tel" name="phone" required />
          </FormGroup>
          <FormGroup label="Date of Birth">
            <Input type="date" name="dob" />
          </FormGroup>
          <FormGroup label="Gender">
            <select
              name="gender"
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Prefer not to say</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </FormGroup>
          <FormGroup label="Nationality" required>
            <Input
              name="nationality"
              required
              placeholder="e.g. Saudi, British, Indian"
            />
          </FormGroup>
          <FormGroup label="Country of Residence" required>
            <select
              name="country"
              required
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {countryOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Current Address / City" fullWidth>
            <Input name="address" placeholder="City, Country" />
          </FormGroup>
        </FormGrid>

        <h3 className="mt-6 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
          Education Background
        </h3>
        <FormGrid>
          <FormGroup label="Highest Qualification" required>
            <select
              name="qualification"
              required
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {qualificationOptions.map((q) => (
                <option key={q}>{q}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Field of Study">
            <Input
              name="field"
              placeholder="e.g. Computer Science, Business..."
            />
          </FormGroup>
          <FormGroup label="Graduation Year">
            <Input
              type="number"
              name="gradYear"
              min={1990}
              max={2025}
              placeholder="e.g. 2020"
            />
          </FormGroup>
          <FormGroup label="Work Experience">
            <select
              name="experience"
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {experienceOptions.map((e) => (
                <option key={e}>{e}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Current Job Title & Employer" fullWidth>
            <Input
              name="currentJob"
              placeholder="e.g. IT Engineer at Saudi Aramco"
            />
          </FormGroup>
        </FormGrid>

        <h3 className="mt-6 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.3rem] font-bold text-primary">
          Programme Selection
        </h3>
        <FormGroup label="Programme / Course" required fullWidth>
          <select
            name="programme"
            required
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
          >
            <option value="">Select programme</option>
            {programmeOptions.map((group) => (
              <optgroup key={group.group} label={group.group}>
                {group.items.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </FormGroup>
        <FormGrid className="mt-4">
          <FormGroup label="Preferred Mode" required>
            <select
              name="mode"
              required
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {modeOptions.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Preferred Start">
            <select
              name="start"
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {startOptions.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup
            label="Why this programme? What are your goals?"
            fullWidth
          >
            <Textarea
              name="motivation"
              placeholder="Tell us about your career objectives and how this programme helps..."
            />
          </FormGroup>
          <FormGroup label="Applying for Scholarship?">
            <select
              name="scholarship"
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              {scholarshipOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="How did you hear about us?">
            <select
              name="referral"
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            >
              <option value="">Select</option>
              {referralOptions.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </FormGroup>
        </FormGrid>

        <div className="mt-6 flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-muted-foreground">
            <Checkbox
              checked={terms}
              onCheckedChange={(v) => setTerms(v === true)}
              required
              className="mt-0.5"
            />
            <span>
              I confirm information is accurate and agree to VVG Academy terms.{" "}
              <span className="text-red-500">*</span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-muted-foreground">
            <Checkbox
              checked={news}
              onCheckedChange={(v) => setNews(v === true)}
              className="mt-0.5"
            />
            <span>Send me programme updates and news.</span>
          </label>
        </div>

        <FormSubmitButton loading={loading}>
          Submit Application
        </FormSubmitButton>
      </form>
    </FormWrapper>
  );
}
