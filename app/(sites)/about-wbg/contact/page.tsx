import { SectionWrapper } from "@/components/sections/section-wrapper";
import { WbgContactForm } from "@/components/forms/wbg-contact-form";

const contactDetails = [
  {
    icon: "👤",
    label: "Eng. Mohammad Shakil",
    value: "Partner & Groups CEO, NTT Groups · VP, WBG",
  },
  {
    icon: "📧",
    label: "Email",
    value: null,
    links: [
      { href: "mailto:ceo@nttgroups.com", text: "ceo@nttgroups.com" },
      {
        href: "mailto:vp@worldbusinessgroups.com",
        text: "vp@worldbusinessgroups.com",
      },
    ],
  },
  {
    icon: "📞",
    label: "Phone",
    value: "UK: +44 7481 350132 · India: +91 92057 40502",
  },
  {
    icon: "🏢",
    label: "UK HQ",
    value: "Office 7253, 182–184 High Street North, East Ham, London E6 2JA",
  },
  {
    icon: "📋",
    label: "Company Registration",
    value: "UK Company Reg. 14946903 — World Businesses Groups Limited",
  },
];

export default function ContactPage() {
  return (
    <SectionWrapper className="pt-8">
      <div className="grid items-start gap-12 md:grid-cols-[1fr_1.5fr]">
        {/* Sidebar */}
        <div>
          <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
            Contact
          </p>
          <h2 className="font-heading text-[2.2rem] font-bold leading-tight text-primary">
            Get in Touch
          </h2>
          <div className="mt-6 flex flex-col gap-5">
            {contactDetails.map((item) => (
              <div key={item.label} className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-[1rem]">
                  {item.icon}
                </div>
                <div>
                  <strong className="block text-[0.88rem] text-primary">
                    {item.label}
                  </strong>
                  {item.value && (
                    <span className="text-[0.84rem] text-muted-foreground">
                      {item.value}
                    </span>
                  )}
                  {item.links &&
                    item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="block text-[0.84rem] text-secondary hover:text-accent"
                      >
                        {link.text}
                      </a>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <WbgContactForm />
      </div>
    </SectionWrapper>
  );
}
