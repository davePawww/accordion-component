import type { faq } from "@/lib/data";
import { useState } from "react";
import HAccordionTrigger from "./h-accordion-trigger";
import HAccordionContent from "./h-accordion-content";

type HAccordionItemProps = {
  faq: faq;
};

export default function HAccordionItem({ faq }: HAccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-4 transition-colors hover:border-slate-700 md:px-6">
      <HAccordionTrigger
        title={faq.title}
        isOpen={isOpen}
        onClick={handleClick}
      />
      <HAccordionContent content={faq.content} isOpen={isOpen} />
    </div>
  );
}
