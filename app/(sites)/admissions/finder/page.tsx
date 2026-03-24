import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";

const careerGoals = [
  {
    icon: "\u{1F510}",
    title: "Become a Cybersecurity Professional",
    description: "CEH \u2192 CISSP \u2192 SOC Analyst. Entry level to expert. 3\u201312 months.",
  },
  {
    icon: "\u{1F4CA}",
    title: "Become a Certified Project Manager",
    description: "PMP (PMI) + PRINCE2. Industry standard. 2\u20134 months per cert.",
  },
  {
    icon: "\u2601\uFE0F",
    title: "Enter Cloud Computing / AWS / Azure",
    description: "CCNA \u2192 AWS SA \u2192 Azure Admin. High demand, global roles.",
  },
  {
    icon: "\u{1F680}",
    title: "Launch / Scale Your Business (CEO Programme)",
    description: "EduPreneurX CEO Institute. Student to accredited CEO. 6 months.",
  },
  {
    icon: "\u{1F916}",
    title: "Get into AI / Data Science",
    description: "Python \u2192 ML \u2192 Deep Learning. One of the fastest growing fields.",
  },
];

const experienceLevels = [
  {
    icon: "\u{1F393}",
    title: "Student / Graduate (No experience)",
    description:
      "Foundation courses in cybersecurity, cloud, AI, and business. Build your first professional credential.",
    bgClass: "bg-navy-light border-[#BDD0FF]",
  },
  {
    icon: "\u{1F4BC}",
    title: "Early Career (1\u20135 years experience)",
    description:
      "Specialisation certifications to accelerate your career \u2014 PMP, CCNA, CEH, AWS.",
    bgClass: "bg-muted",
  },
  {
    icon: "\u{1F3C6}",
    title: "Mid-Senior Professional (5\u201315 years)",
    description:
      "Advanced certifications (CISSP, PRINCE2 Practitioner) + leadership and executive programmes.",
    bgClass: "bg-muted",
  },
  {
    icon: "\u{1F31F}",
    title: "Executive / Entrepreneur (C-Suite / Founder)",
    description:
      "EduPreneurX CEO Programme + Executive Leadership Masterclass. The full CEO accreditation journey.",
    bgClass: "bg-gold-light border-accent",
  },
];

export default function CourseFinderPage() {
  return (
    <>
      <HeroSection
        badge="10 Domains \u00B7 50+ Courses \u00B7 Match Your Goals"
        title="Course Finder"
        subtitle="Browse by domain, experience level, or career goal to find the perfect VVG Academy programme for you."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <div className="grid gap-10 lg:grid-cols-2">
          {/* By Career Goal */}
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
              By Career Goal
            </p>
            <h3 className="mb-4 font-heading text-[1.6rem] font-bold text-primary">
              What do you want to achieve?
            </h3>
            <div className="flex flex-col gap-3">
              {careerGoals.map((goal) => (
                <Link key={goal.title} href="/admissions/apply">
                  <div className="cursor-pointer rounded-lg border border-border bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
                    <p className="text-[0.9rem] font-semibold text-primary">
                      {goal.icon} {goal.title}
                    </p>
                    <p className="mt-1 text-[0.82rem] text-muted-foreground">
                      {goal.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* By Experience Level */}
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
              By Experience Level
            </p>
            <h3 className="mb-4 font-heading text-[1.6rem] font-bold text-primary">
              What&apos;s your background?
            </h3>
            <div className="flex flex-col gap-3">
              {experienceLevels.map((level) => (
                <div
                  key={level.title}
                  className={`rounded-lg border border-border px-5 py-4 ${level.bgClass}`}
                >
                  <p className="text-[0.9rem] font-semibold text-primary">
                    {level.icon} {level.title}
                  </p>
                  <p className="mt-1 text-[0.82rem] text-muted-foreground">
                    {level.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-10 rounded-xl bg-primary p-8 text-center">
          <h3 className="font-heading text-[1.5rem] font-bold text-white">
            Not Sure Which Course to Choose?
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-[0.88rem] text-white/60">
            Submit a short enquiry and our admissions team will recommend the
            best programme for your background and goals.
          </p>
          <Link href="/admissions/apply" className="mt-5 inline-block">
            <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
              Get a Personal Recommendation &rarr;
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
