import Header from "@/components/header";
import Container from "@/components/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "./lib/data";

function App() {
  return (
    <>
      <Container>
        <Header />
        {/* ShadCNs accordion */}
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

        {/* Handmade Accordion */}
      </Container>
    </>
  );
}

export default App;
