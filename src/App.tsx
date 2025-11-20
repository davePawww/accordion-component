import Header from "@/components/header";
import Container from "@/components/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "./lib/data";
import HAccordion from "@/components/h-accordion";
import HAccordionItem from "@/components/h-accordion-item";

function App() {
  return (
    <>
      <Container>
        <Header />

        <h1 className="mt-8 mb-2 text-xl font-bold text-white">ShadCN</h1>
        <Accordion type="multiple" className="space-y-4">
          {faqs.map((faq, index) => {
            return (
              <AccordionItem
                key={`faq-${index}`}
                value={`item-${index}`}
                className="rounded-lg border border-slate-800 bg-slate-900 px-6 transition-colors hover:border-slate-700"
              >
                <AccordionTrigger className="text-slate-100 hover:text-slate-300">
                  {faq.title}
                </AccordionTrigger>
                <AccordionContent className="pt-4 text-slate-400">
                  <p>{faq.content}</p>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        <h1 className="mt-8 mb-2 text-xl font-bold text-white">
          Multiple Mode
        </h1>
        <HAccordion>
          {faqs.map((faq, index) => (
            <HAccordionItem key={`handmade-faq-${index}`} faq={faq} />
          ))}
        </HAccordion>
      </Container>
    </>
  );
}

export default App;
