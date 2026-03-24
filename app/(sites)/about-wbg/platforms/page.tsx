import { SectionWrapper } from "@/components/sections/section-wrapper";

const platforms = [
  {
    icon: "🌐",
    title: "WBG Platform",
    description:
      "Global business networking and member management platform. 2000+ members across 65+ countries.",
  },
  {
    icon: "📡",
    title: "Site Monitoring",
    description:
      "Remote site and infrastructure monitoring system for enterprise and industrial applications.",
  },
  {
    icon: "🏢",
    title: "RBRS Solutions",
    description:
      "Remote Back Office Resources & Solutions. Outsourced back-office services platform. $40M fund.",
  },
  {
    icon: "🎓",
    title: "eEdu Platform",
    description:
      "Education and training platform with 70+ business courses. $40M development fund.",
  },
  {
    icon: "💡",
    title: "Vivid Verse Global",
    description:
      "UK technology company — parent of VVG Academy and all 17 product lines.",
    externalHref: "https://www.vividverseglobal.com",
    externalLabel: "vividverseglobal.com",
  },
  {
    icon: "⚡",
    title: "ZARS Global",
    description:
      "Enterprise technology and business solutions platform. Part of VVG/WBG digital ecosystem.",
  },
  {
    icon: "🤖",
    title: "Pixel Prism",
    description:
      "AI-powered marketing and content creation platform. Used by VVG Academy for digital marketing and student recruitment.",
  },
  {
    icon: "🚀",
    title: "EduPreneurX",
    description: "World's first CEO accreditation platform. Live at edupreneurx.com",
    externalHref: "https://edupreneurx.com",
    externalLabel: "edupreneurx.com",
  },
  {
    icon: "🛍️",
    title: "WBG Global Mall",
    description:
      "E-commerce and global marketplace platform with 2000+ products.",
  },
  {
    icon: "👑",
    title: "Royal Networks",
    description:
      "Ultra-exclusive networking platform for UHNW individuals and royalty. Premium tier service.",
  },
  {
    icon: "☁️",
    title: "WBG Cloud Services",
    description:
      "Cloud hosting, infrastructure, and managed services platform for SMEs and enterprises.",
  },
  {
    icon: "🔗",
    title: "INRE Platform",
    description:
      "Integrated Networking and Relationship Engine — connecting members intelligently across the WBG ecosystem.",
  },
  {
    icon: "📰",
    title: "WBG News",
    description:
      "Business news, market intelligence, and information platform for WBG members globally.",
  },
  {
    icon: "📋",
    title: "WBG Certificates",
    description:
      "Digital certificate generation and verification system for all WBG/VVG Academy credentials.",
  },
  {
    icon: "📊",
    title: "WBG Knowledge Bank",
    description:
      "Business research, intelligence, and knowledge management hub for members.",
  },
  {
    icon: "🔒",
    title: "RConnect (RoyalWhatsApp)",
    description:
      "Secure communication platform for premium and royal network members.",
  },
];

export default function PlatformsPage() {
  return (
    <SectionWrapper
      tag="Digital Ecosystem"
      title="17+ Owned Digital Platforms"
      subtitle="VVG and WBG own and operate 17+ proprietary digital platforms and applications — a unique portfolio spanning education, marketing, services, networking, and enterprise solutions."
      className="pt-8"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {platforms.map((platform) => (
          <div
            key={platform.title}
            className="rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:border-accent"
          >
            <div className="mb-3 text-[1.7rem]">{platform.icon}</div>
            <h3 className="font-heading text-[1.2rem] font-semibold text-primary">
              {platform.title}
            </h3>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
              {platform.description}
            </p>
            {"externalHref" in platform && platform.externalHref && (
              <a
                href={platform.externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-[0.78rem] text-secondary"
              >
                {platform.externalLabel} ↗
              </a>
            )}
          </div>
        ))}

        {/* Coming Soon card */}
        <div className="rounded-lg border border-primary bg-primary p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
          <div className="mb-3 text-[1.7rem]">➕</div>
          <h3 className="font-heading text-[1.2rem] font-semibold text-accent">
            More Coming
          </h3>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-white/60">
            Additional platforms in development pipeline as part of WBG&apos;s 2030
            product expansion strategy.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
