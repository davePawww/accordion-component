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
      className={`pt-4 text-sm text-slate-400 ${isOpen ? "block" : "hidden"}`}
    >
      {content}
    </div>
  );
}
