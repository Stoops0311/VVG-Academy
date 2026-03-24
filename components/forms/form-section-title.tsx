interface FormSectionTitleProps {
  children: React.ReactNode;
}

export function FormSectionTitle({ children }: FormSectionTitleProps) {
  return (
    <h3 className="mt-6 mb-4 border-b-2 border-gold-light pb-2 font-heading text-[1.5rem] font-bold text-primary first:mt-0">
      {children}
    </h3>
  );
}
