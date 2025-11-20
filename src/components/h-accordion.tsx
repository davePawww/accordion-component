type HAccordionProps = {
  children: React.ReactNode;
};

export default function HAccordion({ children }: HAccordionProps) {
  return <div className="space-y-4">{children}</div>;
}
