import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GatewayCard } from "@/components/cards/gateway-card";

const gatewayCards = [
  {
    number: "01",
    icon: "\u{1F393}",
    title: "VVG Academy",
    subtitle:
      "Main academy site — programmes, curriculum, admissions, accreditation",
    pages: [
      "Home",
      "About",
      "Programmes",
      "Curriculum",
      "Admissions",
      "Accreditation",
      "Founder",
    ],
    href: "/academy",
    colorClass:
      "border border-[#C9992A]/20 bg-[#C9992A]/5 hover:border-[#C9992A]/60 hover:bg-[#C9992A]/10",
  },
  {
    number: "02",
    icon: "\u{1F680}",
    title: "EduPreneurX",
    subtitle:
      "CEO Institute — world's first accreditation body for entrepreneurs",
    pages: [
      "Home",
      "About",
      "CEO Programme",
      "Entrepreneur Journey",
      "Faculty",
      "Apply",
    ],
    href: "/edupreneurx",
    colorClass:
      "border border-secondary/20 bg-secondary/5 hover:border-secondary/60 hover:bg-secondary/10",
  },
  {
    number: "03",
    icon: "\u{1F91D}",
    title: "Partnership Portal",
    subtitle:
      "All stakeholder forms — colleges, investors, institutes, universities, promoters",
    pages: [
      "Overview",
      "Proposal A",
      "Proposal B",
      "Investor",
      "University",
      "Product Partners",
    ],
    href: "/partnerships",
    colorClass:
      "border border-blue-500/20 bg-blue-500/5 hover:border-blue-500/60 hover:bg-blue-500/10",
  },
  {
    number: "04",
    icon: "\u{1F4CB}",
    title: "Admissions Portal",
    subtitle:
      "Student & corporate enrolment — apply for any programme online",
    pages: [
      "Course Finder",
      "Apply",
      "Corporate Training",
      "International",
      "Scholarships",
    ],
    href: "/admissions",
    colorClass:
      "border border-purple-500/20 bg-purple-500/5 hover:border-purple-500/60 hover:bg-purple-500/10",
  },
  {
    number: "05",
    icon: "\u{1F30D}",
    title: "About WBG & VVG",
    subtitle:
      "Corporate overview — NTT Groups, WBG, RGS, global platforms",
    pages: [
      "NTT Groups",
      "WBG Divisions",
      "Digital Platforms",
      "Vision 2030",
      "Contact",
    ],
    href: "/about-wbg",
    colorClass:
      "border border-red-500/20 bg-red-500/5 hover:border-red-500/60 hover:bg-red-500/10",
  },
];

const ecosystemCards = [
  {
    tag: "Academy",
    title: "VVG Academy (UK)",
    description:
      "UK-registered educational institution delivering globally accredited professional certifications, technical training, and entrepreneurship programmes. 10 domains, 50+ courses.",
    href: "/academy",
    linkText: "Open Academy Site",
  },
  {
    tag: "CEO Institute",
    title: "EduPreneurX",
    description:
      "World's first accreditation body for entrepreneurs. Registered under Radiant Global Society (RGS). CEO Institute — from student to founder to certified CEO.",
    href: "/edupreneurx",
    linkText: "Open EduPreneurX",
  },
  {
    tag: "Stakeholders",
    title: "Partnership Portal",
    description:
      "Complete forms for all stakeholders — college agreements, joint ventures, investors, product partners, training institutes, universities, corporate training.",
    href: "/partnerships",
    linkText: "Open Partnership Portal",
  },
  {
    tag: "Enrolment",
    title: "Admissions Portal",
    description:
      "Student enrolment, corporate training agreements, international student applications, course finder, scholarship requests — all in one place.",
    href: "/admissions",
    linkText: "Open Admissions",
  },
  {
    tag: "Corporate",
    title: "WBG & VVG Corporate",
    description:
      "NTT Groups ecosystem overview, WBG 33+ divisions, 17 digital platforms, Vision 2030 alignment, global investment opportunities, and corporate contacts.",
    href: "/about-wbg",
    linkText: "Open Corporate Site",
  },
];

const externalSites = [
  {
    label: "Parent Company",
    name: "vividverseglobal.com",
    href: "https://www.vividverseglobal.com",
  },
  {
    label: "CEO Institute",
    name: "edupreneurx.com",
    href: "https://edupreneurx.com",
  },
  {
    label: "Global Platform",
    name: "worldbusinessgroups.com",
    href: "https://www.info.worldbusinessgroups.com/",
  },
  {
    label: "Founder",
    name: "mshakil.info",
    href: "https://www.mshakil.info/",
  },
];

export default function GatewayPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-primary px-6 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(14,124,123,0.15),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(201,153,42,0.08),transparent_45%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-accent to-secondary" />
        <div className="relative z-10 mx-auto w-full max-w-[1300px]">
          <p className="animate-fade-up mb-5 text-[0.7rem] font-semibold tracking-[4px] text-accent uppercase">
            UK Registered &middot; Vision 2030 Aligned &middot; 30+ Years
            Leadership
          </p>
          <h1 className="animate-fade-up font-heading text-[3rem] font-bold leading-[1.05] text-white lg:text-[4.5rem]">
            VVG <span className="text-accent">Ecosystem</span>
            <br />
            Gateway Portal
          </h1>
          <p className="animate-fade-up delay-1 mt-6 max-w-[620px] text-[1.1rem] leading-relaxed text-white/60">
            The unified digital gateway to all VVG Academy, EduPreneurX,
            Partnership, and Admissions portals — all operating under the World
            Business Groups (WBG) and Vivid Verse Global (VVG) UK ecosystem, led
            by Eng. Mohammad Shakil.
          </p>
          <div className="animate-fade-up delay-2 mt-8 flex flex-wrap gap-4">
            <Link href="/academy">
              <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
                Explore VVG Academy
              </Button>
            </Link>
            <Link href="/edupreneurx">
              <Button
                variant="outline"
                className="border-white/40 px-7 py-3 text-white hover:border-accent hover:text-accent"
              >
                EduPreneurX CEO Institute
              </Button>
            </Link>
          </div>

          {/* Gateway Cards */}
          <div className="animate-fade-up delay-3 mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {gatewayCards.map((card) => (
              <GatewayCard key={card.number} {...card} />
            ))}
          </div>

          {/* External Links Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-6 rounded-lg border border-white/10 bg-black/25 px-6 py-5">
            {externalSites.map((site) => (
              <div
                key={site.href}
                className="flex items-center gap-2 text-[0.82rem] text-white/60"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {site.label}:{" "}
                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent"
                >
                  {site.name}
                </a>
              </div>
            ))}
          </div>

          {/* Founder Strip */}
          <div className="mt-6 flex items-center gap-6 rounded-lg border border-white/10 bg-white/[.03] px-6 py-5">
            <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary font-heading text-xl font-bold text-accent">
              MS
            </div>
            <div>
              <div className="font-heading text-lg font-bold text-white">
                Eng. Mohammad Shakil
              </div>
              <div className="text-[0.77rem] leading-relaxed text-white/60">
                Partner &amp; Groups CEO, NTT Groups &nbsp;&bull;&nbsp; Vice
                President, World Business Groups (WBG) &nbsp;&bull;&nbsp;
                Founder, VVG Academy (UK) &nbsp;&bull;&nbsp; Director of 12
                Subsidiary Companies &nbsp;&bull;&nbsp; $21.6B Projects
                Delivered
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Overview Section */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-[1300px]">
          <p className="mb-2 text-[0.68rem] font-semibold tracking-[3px] text-secondary uppercase">
            The Ecosystem
          </p>
          <h2 className="font-heading text-[2.4rem] font-bold text-primary">
            Five Interconnected Platforms
          </h2>
          <p className="mt-3 max-w-[640px] text-[0.95rem] leading-relaxed text-muted-foreground">
            Each site below serves a distinct purpose within the VVG ecosystem.
            Together they form a complete educational and business platform —
            from curriculum delivery to partnership registration to investor
            onboarding.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ecosystemCards.map((card) => (
              <div
                key={card.title}
                className="rounded-lg border border-border bg-white p-6"
              >
                <p className="mb-2 text-[0.67rem] font-semibold tracking-[2.5px] text-secondary uppercase">
                  {card.tag}
                </p>
                <h3 className="font-heading text-[1.15rem] font-bold text-primary">
                  {card.title}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="mt-3 inline-block text-[0.78rem] font-semibold text-secondary"
                >
                  {card.linkText} &rarr;
                </Link>
              </div>
            ))}
            {/* External Links Card (dark) */}
            <div className="rounded-lg border border-white/10 bg-primary p-6">
              <p className="mb-2 text-[0.67rem] font-semibold tracking-[2.5px] text-accent uppercase">
                External Links
              </p>
              <h3 className="font-heading text-[1.15rem] font-bold text-white">
                Official Web Presence
              </h3>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-white/70">
                Official websites of the VVG ecosystem — parent company, CEO
                institute, WBG platform, and founder profile.
              </p>
              <div className="mt-3 flex flex-col gap-1.5">
                <a
                  href="https://www.vividverseglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.78rem] font-medium text-accent"
                >
                  VividVerseGlobal.com &#8599;
                </a>
                <a
                  href="https://edupreneurx.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.78rem] font-medium text-accent"
                >
                  EduPreneurX.com &#8599;
                </a>
                <a
                  href="https://www.info.worldbusinessgroups.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.78rem] font-medium text-accent"
                >
                  WorldBusinessGroups.com &#8599;
                </a>
                <a
                  href="https://www.mshakil.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.78rem] font-medium text-accent"
                >
                  mshakil.info &#8599;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
