import { SectionWrapper } from "@/components/sections/section-wrapper";
import { StudentApplicationForm } from "@/components/forms/student-application-form";

export default function ApplyPage() {
  return (
    <SectionWrapper tag="Online Application" title="Apply to VVG Academy">
      <StudentApplicationForm />
    </SectionWrapper>
  );
}
