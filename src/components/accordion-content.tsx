type AccordionContentProps = {
  content: string;
};

export default function AccordionContent({ content }: AccordionContentProps) {
  return <div className="text-background">{content}</div>;
}
