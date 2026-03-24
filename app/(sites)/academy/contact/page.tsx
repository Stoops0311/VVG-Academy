"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

const contactInfo = [
  {
    icon: "\u{1F464}",
    label: "Eng. Mohammad Shakil",
    value: "Partner & Groups CEO, NTT Groups · VP, WBG · Founder, VVG Academy",
  },
  {
    icon: "\u{1F310}",
    label: "Website",
    value: "www.mshakil.info",
    href: "https://www.mshakil.info/",
  },
  {
    icon: "\u{1F4E7}",
    label: "Email",
    value: "ceo@nttgroups.com",
    href: "mailto:ceo@nttgroups.com",
  },
  {
    icon: "\u{1F4DE}",
    label: "Phone",
    value: "UK: +44 7481 350132 · India: +91 92057 40502",
  },
  {
    icon: "\u{1F3E2}",
    label: "UK Office",
    value: "Office 7253, 182–184 High Street North, East Ham, London E6 2JA",
  },
];

const enquiryTypes = [
  "Programme / Course Information",
  "Admissions Query",
  "Partnership / Collaboration",
  "Corporate Training",
  "Accreditation",
  "EduPreneurX",
  "General Information",
];

const contactCountries = [
  "Saudi Arabia",
  "UAE",
  "UK",
  "India",
  "Other",
];

export default function ContactPage() {
  const { loading, submitForm } = useFormSubmit();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    await submitForm({
      formType: "General Enquiry — VVG Academy",
      firstName: data.firstName as string,
      lastName: data.lastName as string,
      email: data.email as string,
      phone: data.phone as string,
      country: data.country as string,
      formData: data as Record<string, unknown>,
    });
  };

  return (
    <>
      <HeroSection
        badge="Academy · Admissions · Corporate · General Enquiry"
        title="Contact VVG Academy"
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.6fr]">
          {/* Left: Contact Info */}
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
              Get in Touch
            </p>
            <h2 className="font-heading text-[2.2rem] font-bold leading-tight text-primary">
              We&apos;d Love to Hear from You
            </h2>
            <div className="mt-5 flex flex-col gap-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-base">
                    {item.icon}
                  </div>
                  <div>
                    <strong className="block text-[0.88rem] text-primary">
                      {item.label}
                    </strong>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={
                          item.href.startsWith("mailto:") ? undefined : "_blank"
                        }
                        rel="noopener noreferrer"
                        className="text-[0.84rem] text-secondary"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-[0.84rem] text-muted-foreground">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <InfoBox className="mt-6">
              <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                For <strong>partnership enquiries</strong>, please use the
                dedicated{" "}
                <Link
                  href="/partnerships"
                  className="font-semibold text-secondary"
                >
                  Partnership Portal &rarr;
                </Link>{" "}
                which has specific forms for each stakeholder type.
              </p>
            </InfoBox>
          </div>

          {/* Right: Contact Form */}
          <FormWrapper title="General Enquiry Form">
            <form onSubmit={handleSubmit}>
              <FormGrid>
                <FormGroup label="First Name" required>
                  <Input name="firstName" required />
                </FormGroup>
                <FormGroup label="Last Name" required>
                  <Input name="lastName" required />
                </FormGroup>
                <FormGroup label="Email" required>
                  <Input name="email" type="email" required />
                </FormGroup>
                <FormGroup label="Phone / WhatsApp" required>
                  <Input name="phone" type="tel" required />
                </FormGroup>
                <FormGroup label="Organisation">
                  <Input
                    name="org"
                    placeholder="Company or institution"
                  />
                </FormGroup>
                <FormGroup label="Country">
                  <Select name="country">
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {contactCountries.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Enquiry Type" required fullWidth>
                  <Select name="type" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {enquiryTypes.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormGroup>
                <FormGroup label="Message" required fullWidth>
                  <Textarea
                    name="message"
                    required
                    placeholder="Please describe your enquiry in detail..."
                    className="min-h-[120px]"
                  />
                </FormGroup>
              </FormGrid>
              <FormSubmitButton loading={loading}>
                Send Enquiry
              </FormSubmitButton>
            </form>
          </FormWrapper>
        </div>
      </SectionWrapper>
    </>
  );
}
