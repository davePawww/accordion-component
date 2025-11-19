type AccordionItemProps = {
  title: string;
};

export default function AccordionItem({ title }: AccordionItemProps) {
  return <div className="text-background">{title}</div>;
}
