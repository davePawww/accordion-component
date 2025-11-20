type HAccordionContentProps = {
  content: string;
  isOpen: boolean;
};

export default function HAccordionContent({
  content,
  isOpen,
}: HAccordionContentProps) {
  return (
    <div
      className={`overflow-hidden text-sm text-slate-400 transition-all duration-400 ease-out ${
        isOpen ? "pt-4" : "h-0"
      }`}
    >
      {content}
    </div>
  );
}
