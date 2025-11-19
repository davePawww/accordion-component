import AccordionContent from "@/components/accordion-content";
import AccordionItem from "@/components/accordion-item";
import { faqs, type faq } from "@/lib/data";

export default function Accordion() {
  return (
    <>
      {faqs.map((faq: faq, index) => (
        <div key={index}>
          <AccordionItem title={faq.title} />
          <AccordionContent content={faq.content} />
        </div>
      ))}
    </>
  );
}
