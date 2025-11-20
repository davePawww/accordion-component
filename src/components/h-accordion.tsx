type HAccordionProps = {
  children: React.ReactNode;
};

export default function HAccordion({ children }: HAccordionProps) {
  return <div className="mt-16 space-y-4">{children}</div>;
}
