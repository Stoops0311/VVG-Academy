import Link from "next/link";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { MentorCard } from "@/components/cards/mentor-card";
import { InfoBox } from "@/components/cards/info-box";

export const metadata = {
  title: "Faculty & Mentors — EduPreneurX",
  description:
    "EduPreneurX draws its mentoring panel from industry veterans across technology, business, finance, and entrepreneurship.",
};

export default function FacultyPage() {
  return (
    <SectionWrapper
      tag="Leadership & Mentors"
      title="Faculty & Mentoring Team"
      subtitle="EduPreneurX draws its mentoring panel from industry veterans across technology, business, finance, and entrepreneurship — all personally vetted by Eng. Mohammad Shakil."
    >
      <div className="mb-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <MentorCard
          initials="MS"
          name="Eng. Mohammad Shakil"
          role="Founder · CEO Mentor · Lead Instructor"
          description="Groups CEO of NTT Groups, VP of WBG. M.Tech, MBA, PMP, CPTE. $21.6B project portfolio. 30+ years across THALES, Ericsson, STC, HCL. Founder of 17+ digital platforms."
          link={{ label: "mshakil.info ↗", href: "https://www.mshakil.info/" }}
        />
        <MentorCard
          initials="TBA"
          name="Industry Mentors (Onboarding)"
          role="Business Leaders & Entrepreneurs"
          description="EduPreneurX is actively onboarding senior mentors from UK, KSA, UAE, India, and USA across technology, finance, and entrepreneurship. Expressions of interest welcome."
          avatarGradient="bg-gradient-to-br from-secondary to-[#065F46]"
        />
        <MentorCard
          initials="ADV"
          name="Academic Advisory Council"
          role="Curriculum Governance"
          description="Academic advisory council comprising professors, business school alumni, and certified professionals guiding curriculum design and quality standards across all EduPreneurX pathways."
          avatarGradient="bg-gradient-to-br from-[#7C3AED] to-[#4C1D95]"
        />
      </div>
      <InfoBox>
        <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
          Interested in joining EduPreneurX as a mentor, industry advisor, or
          guest speaker? Submit your profile through our{" "}
          <Link
            href="/edupreneurx/apply"
            className="cursor-pointer font-semibold text-secondary hover:underline"
          >
            application portal →
          </Link>
        </p>
      </InfoBox>
    </SectionWrapper>
  );
}
