import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { InfoBox } from "@/components/cards/info-box";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const courses = [
  {
    domain: "Cybersecurity",
    color: "#1B4F72",
    certifications:
      "CEH (Certified Ethical Hacker) · CISSP · CompTIA Security+ · SOC Analyst · Penetration Testing · Digital Forensics · CISM",
    audience: "IT Professionals, Security Engineers",
    duration: "2–6 months",
  },
  {
    domain: "Data Centers",
    color: "#0E7C7B",
    certifications:
      "CDCP (Certified Data Center Professional) · CDCS · CDCE · Data Center Operations & Management · DC Design & Architecture",
    audience: "IT Engineers, Infrastructure Managers",
    duration: "1–3 months",
  },
  {
    domain: "Project Management",
    color: "#2D6A4F",
    certifications:
      "PMP (PMI) · PRINCE2 Foundation & Practitioner · Agile Scrum Master (CSM) · PMO Development · Risk Management",
    audience: "Project Managers, Team Leads, Professionals",
    duration: "1–4 months",
  },
  {
    domain: "Cloud & Networking",
    color: "#1A5276",
    certifications:
      "CCNA · CCNP · AWS Solutions Architect · Microsoft Azure Administrator · Google Cloud Associate · VMware vSphere",
    audience: "Network Engineers, IT Architects",
    duration: "2–6 months",
  },
  {
    domain: "AI / ML & STEM",
    color: "#6B2FA0",
    certifications:
      "AI/ML Fundamentals · Deep Learning · Robotics & IoT · Data Science (Python/R) · Prompt Engineering · Computer Vision",
    audience: "Students, Developers, Youth Programme",
    duration: "1–6 months",
  },
  {
    domain: "Business & Finance",
    color: "#8B6914",
    certifications:
      "Accounting Fundamentals · Financial Analysis · MBA Preparation · CFA Exam Prep · Business Communication · Economics",
    audience: "Professionals, Finance Graduates",
    duration: "1–3 months",
  },
  {
    domain: "Entrepreneurship",
    color: "#C9992A",
    certifications:
      "Business Planning · Startup Strategy · Lean Startup · CEO Programme (EduPreneurX) · Pitch Perfect · Venture Finance",
    audience: "Entrepreneurs, Startup Founders, CEOs",
    duration: "2–6 months",
  },
  {
    domain: "Renewable Energy",
    color: "#155724",
    certifications:
      "Solar PV System Design · Energy Management Systems · Green Building · LEED Certification Prep · Offshore Wind",
    audience: "Engineers, Sustainability Professionals",
    duration: "1–3 months",
  },
  {
    domain: "Telecom & Infrastructure",
    color: "#C0392B",
    certifications:
      "Telecom Engineering Fundamentals · 5G/6G Technologies · Network Design & Architecture · CPTE Chartered Telecom",
    audience: "Telecom Engineers, Infrastructure Architects",
    duration: "2–5 months",
  },
  {
    domain: "Corporate Leadership",
    color: "#0B1F4B",
    certifications:
      "Executive Leadership Masterclass · Strategic Management · C-Suite Development · Board Director Training · Change Management",
    audience: "Senior Executives, Directors, VPs",
    duration: "1–4 months",
  },
];

const partners = [
  {
    icon: "\u{1F1EC}\u{1F1E7}",
    title: "United Kingdom",
    description:
      "UK university partnerships for curriculum development, dual-certification pathways, and academic credit recognition.",
  },
  {
    icon: "\u{1F1FA}\u{1F1F8}",
    title: "United States",
    description:
      "PMI (Boston University, PMP), IEEE, American Board of Engineering Professional (CPTE), CompTIA accreditation.",
  },
  {
    icon: "\u{1F1E9}\u{1F1EA}",
    title: "Europe",
    description:
      "German and French university affiliations, EU-recognised professional qualifications. PRINCE2 (Axelos, UK).",
  },
  {
    icon: "\u{1F30F}",
    title: "Middle East & GCC",
    description:
      "NISA & MISA compliance (KSA), TVTC and HRDF government body recognition, Australian university pathways.",
  },
];

export default function ProgrammesPage() {
  return (
    <>
      <HeroSection
        badge="UK Accredited · Industry Aligned · Vision 2030 Ready"
        title="Programme Portfolio"
        subtitle="50+ industry-aligned certifications across 10 domains — designed for professionals, engineers, entrepreneurs, and students globally."
        className="pb-14 pt-20"
      >
        <Link href="/academy/curriculum">
          <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
            View Detailed Curriculum
          </Button>
        </Link>
        <Link href="/academy/admissions">
          <Button
            variant="outline"
            className="border-white/40 px-7 py-3 text-white hover:border-accent hover:text-accent"
          >
            Apply Now
          </Button>
        </Link>
      </HeroSection>

      {/* Course Portfolio Table */}
      <SectionWrapper tag="All Domains" title="Course Portfolio">
        <div className="mt-4 overflow-x-auto rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-primary hover:bg-primary">
                <TableHead className="text-[0.82rem] font-semibold tracking-wide text-white">
                  Domain
                </TableHead>
                <TableHead className="text-[0.82rem] font-semibold tracking-wide text-white">
                  Certifications &amp; Courses
                </TableHead>
                <TableHead className="text-[0.82rem] font-semibold tracking-wide text-white">
                  Target Audience
                </TableHead>
                <TableHead className="text-[0.82rem] font-semibold tracking-wide text-white">
                  Duration
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.domain} className="hover:bg-blue-50">
                  <TableCell className="align-top font-medium">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: course.color }}
                      />
                      <strong className="text-[0.86rem]">
                        {course.domain}
                      </strong>
                    </div>
                  </TableCell>
                  <TableCell className="align-top text-[0.86rem] text-muted-foreground">
                    {course.certifications}
                  </TableCell>
                  <TableCell className="align-top text-[0.86rem] text-muted-foreground">
                    {course.audience}
                  </TableCell>
                  <TableCell className="align-top text-[0.86rem] text-muted-foreground">
                    {course.duration}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <InfoBox className="mt-6">
          <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
            All programmes carry UK accreditation. Delivery modes: in-person,
            online, hybrid. Dual-certification available through university
            partnerships. Corporate cohort pricing available for 10+ enrolments.
          </p>
        </InfoBox>
      </SectionWrapper>

      {/* University Partners */}
      <SectionWrapper
        variant="light"
        tag="Partnerships"
        title="University & Accreditation Partners"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p) => (
            <div
              key={p.title}
              className="rounded-lg border border-border bg-white p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-3 text-[2.2rem]">{p.icon}</div>
              <h3 className="font-heading text-[1.2rem] font-semibold text-primary">
                {p.title}
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
