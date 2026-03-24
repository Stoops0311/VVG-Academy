import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { InfoBox } from "@/components/cards/info-box";

interface Module {
  title: string;
  description: string;
  meta: string;
}

interface CurriculumBlock {
  heading: string;
  modules: Module[];
}

const curriculumBlocks: CurriculumBlock[] = [
  {
    heading: "1. Cybersecurity — CEH & CISSP Pathway",
    modules: [
      {
        title: "Module 1: Ethical Hacking Fundamentals",
        description:
          "Introduction to ethical hacking, hacker mindset, penetration testing methodology, footprinting, reconnaissance, scanning networks and enumeration techniques.",
        meta: "Duration: 2 weeks · CEH Aligned",
      },
      {
        title: "Module 2: System Hacking & Exploitation",
        description:
          "Password cracking, privilege escalation, covering tracks, system exploitation using Metasploit. Hands-on labs with controlled environments.",
        meta: "Duration: 2 weeks · Practical Labs",
      },
      {
        title: "Module 3: Web Application Security",
        description:
          "OWASP Top 10, SQL injection, XSS, CSRF, broken authentication, API security testing, web application firewall configuration.",
        meta: "Duration: 2 weeks · OWASP Framework",
      },
      {
        title: "Module 4: Network Security & Firewalls",
        description:
          "Network architecture, firewall design, IDS/IPS configuration, VPN setup, zero-trust architecture, network traffic analysis with Wireshark.",
        meta: "Duration: 2 weeks · Industry Labs",
      },
      {
        title: "Module 5: Cryptography & PKI",
        description:
          "Symmetric and asymmetric encryption, digital signatures, certificate authority management, PKI design, TLS/SSL protocols and implementation.",
        meta: "Duration: 1 week · CISSP Domain",
      },
      {
        title: "Module 6: Incident Response & Forensics",
        description:
          "IR planning, forensic evidence collection, chain of custody, memory analysis, disk forensics, log analysis, threat hunting, SIEM operation.",
        meta: "Duration: 2 weeks · SOC Analyst Path",
      },
    ],
  },
  {
    heading: "2. Project Management — PMP & PRINCE2 Pathway",
    modules: [
      {
        title: "Module 1: Project Initiation & Charter",
        description:
          "Business case development, stakeholder identification and analysis, project charter creation, feasibility assessment, benefits realisation framework.",
        meta: "PMP: Project Initiation Domain",
      },
      {
        title: "Module 2: Planning, Scope & Schedule",
        description:
          "WBS creation, network diagrams, critical path method (CPM), PERT analysis, resource planning, budget estimation (CAPEX/OPEX), risk registers.",
        meta: "PMP: Planning Domain · PRINCE2 Plans",
      },
      {
        title: "Module 3: Agile, Scrum & Hybrid",
        description:
          "Agile manifesto, Scrum ceremonies, sprint planning, product backlog management, velocity tracking, Kanban boards, SAFe framework overview.",
        meta: "CSM Aligned · Hybrid Approaches",
      },
      {
        title: "Module 4: Risk & Quality Management",
        description:
          "Risk identification, qualitative/quantitative analysis, Monte Carlo simulation, quality planning (QA/QC), Six Sigma introduction, ISO standards.",
        meta: "PMP: Risk Domain · ISO 9001",
      },
      {
        title: "Module 5: Stakeholder & Communication",
        description:
          "Stakeholder engagement matrix, communication management plan, conflict resolution, negotiation techniques, reporting dashboards, executive briefings.",
        meta: "PMP: Communication Domain",
      },
      {
        title: "Module 6: PMO & Programme Management",
        description:
          "PMO design and implementation, programme governance, benefits management, portfolio alignment, project audits, lessons learned frameworks.",
        meta: "PRINCE2 Practitioner Level",
      },
    ],
  },
  {
    heading: "3. Entrepreneurship & CEO Programme (EduPreneurX)",
    modules: [
      {
        title: "Module 1: Idea Validation & Market Research",
        description:
          "Problem-solution fit, lean canvas, customer discovery interviews, TAM/SAM/SOM analysis, competitive landscape mapping, MVP design thinking.",
        meta: "EduPreneurX Foundation",
      },
      {
        title: "Module 2: Business Model Design",
        description:
          "Business Model Canvas, revenue model selection (SaaS, marketplace, product, service), unit economics, cost structure, pricing strategy and models.",
        meta: "EduPreneurX Core",
      },
      {
        title: "Module 3: Legal, IP & Company Formation",
        description:
          "UK company formation, intellectual property (patents, trademarks, copyright), shareholder agreements, term sheets, director responsibilities, GDPR.",
        meta: "CEO Track — Legal Foundations",
      },
      {
        title: "Module 4: Fundraising & Venture Finance",
        description:
          "VC landscape, angel investing, crowdfunding, pitch deck mastery, valuation methods, cap table management, due diligence process, term sheets.",
        meta: "CEO Track — Finance",
      },
      {
        title: "Module 5: Leadership, Culture & Team Building",
        description:
          "Executive presence, leadership styles, building high-performance teams, OKR frameworks, equity compensation, talent acquisition, remote teams.",
        meta: "CEO Track — Leadership",
      },
      {
        title: "Module 6: Scaling & Global Expansion",
        description:
          "Product-market fit, growth hacking, international market entry strategy, franchise and licensing models, M&A considerations, exit strategy planning.",
        meta: "CEO Track — Scale & Growth",
      },
    ],
  },
  {
    heading: "4. AI & Data Science Pathway",
    modules: [
      {
        title: "Module 1: Python for Data Science",
        description:
          "Python fundamentals, NumPy, Pandas, data manipulation, data visualisation with Matplotlib and Seaborn, Jupyter notebooks, data cleaning pipelines.",
        meta: "Foundation · All AI Pathways",
      },
      {
        title: "Module 2: Machine Learning Fundamentals",
        description:
          "Supervised/unsupervised learning, linear/logistic regression, decision trees, random forests, SVM, K-means clustering, model evaluation metrics.",
        meta: "ML Core · Scikit-learn",
      },
      {
        title: "Module 3: Deep Learning & Neural Networks",
        description:
          "Artificial neural networks, CNN, RNN, LSTM, transfer learning, TensorFlow and PyTorch frameworks, model deployment, edge AI considerations.",
        meta: "Advanced · TensorFlow/PyTorch",
      },
    ],
  },
];

export default function CurriculumPage() {
  return (
    <>
      <HeroSection
        badge="Detailed Syllabus · Module Breakdown · Learning Outcomes"
        title="Detailed Curriculum"
        subtitle="Full module-by-module breakdown for our flagship programmes — designed with industry advisory input and mapped to globally recognised certification standards."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        {curriculumBlocks.map((block, idx) => (
          <div key={block.heading} className={idx > 0 ? "mt-12" : ""}>
            <h3 className="mb-5 border-l-4 border-accent pl-4 font-heading text-[1.7rem] font-bold text-primary">
              {block.heading}
            </h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {block.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="font-heading text-[1.2rem] font-semibold text-primary">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
                    {mod.description}
                  </p>
                  <div
                    className={`mt-3 text-[0.78rem] font-semibold ${
                      block.heading.includes("Entrepreneurship")
                        ? "text-accent"
                        : "text-secondary"
                    }`}
                  >
                    {mod.meta}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <InfoBox variant="teal" className="mt-10">
          <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
            Full curriculum documentation for all domains available upon request.
            Institutional partners receive complete instructor guides, assessment
            rubrics, and LMS-ready course materials.
          </p>
        </InfoBox>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/academy/admissions">
            <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
              Apply for a Programme
            </Button>
          </Link>
          <Link href="/partnerships">
            <Button className="bg-secondary px-7 py-3 font-semibold text-white hover:bg-secondary/90">
              Request Institutional Curriculum Pack
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
