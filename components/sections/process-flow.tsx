interface Step {
  number: number;
  title: string;
  description: string;
}

interface ProcessFlowProps {
  steps: Step[];
}

export function ProcessFlow({ steps }: ProcessFlowProps) {
  return (
    <div className="relative grid grid-cols-2 gap-8 text-center md:grid-cols-5">
      {/* Connecting line */}
      <div className="absolute top-7 left-[10%] right-[10%] hidden h-0.5 bg-gradient-to-r from-accent to-secondary md:block" />
      {steps.map((step) => (
        <div key={step.number} className="relative z-10">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-accent bg-white font-heading text-xl font-bold text-primary">
            {step.number}
          </div>
          <h4 className="text-[0.85rem] font-semibold text-primary">
            {step.title}
          </h4>
          <p className="mt-1 text-[0.76rem] leading-snug text-muted-foreground">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}
