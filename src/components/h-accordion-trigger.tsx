import { ChevronDownIcon } from "lucide-react";

type HAccordionTriggerProps = {
  title: string;
  isOpen: boolean;
  onClick: () => void;
};

export default function HAccordionTrigger({
  title,
  isOpen,
  onClick,
}: HAccordionTriggerProps) {
  return (
    <div
      className="flex justify-between text-slate-100 hover:text-slate-300"
      onClick={onClick}
    >
      <p className="text-extrabold text-sm hover:underline">{title}</p>
      {isOpen ? (
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 rotate-180 transition-transform duration-400" />
      ) : (
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      )}
    </div>
  );
}
