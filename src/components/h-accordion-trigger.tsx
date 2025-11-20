type HAccordionTriggerProps = {
  title: string;
  onClick: () => void;
};

export default function HAccordionTrigger({
  title,
  onClick,
}: HAccordionTriggerProps) {
  return (
    <div className="text-slate-100 hover:text-slate-300" onClick={onClick}>
      {title}
    </div>
  );
}
