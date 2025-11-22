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
import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

function App() {
  const [openId, setOpenId] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setOpenId(openId === index ? null : index);
  };

  return (
    <>
      <Container>
        <Header />

        <h1 className="mt-6 mb-2 text-xl font-bold text-white md:mt-8">ShadCN</h1>
        <Accordion type="single" className="space-y-4">
          {faqs.map((faq, index) => {
            return (
              <AccordionItem
                key={`faq-${index}`}
                value={`item-${index}`}
                className="rounded-lg border border-slate-800 bg-slate-900 px-4 transition-colors hover:border-slate-700 md:px-6"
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

        <h1 className="mt-6 mb-2 text-xl font-bold text-white md:mt-8">Single Mode</h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-4 transition-colors hover:border-slate-700 md:px-6"
            >
              <div
                className="flex justify-between text-slate-100 hover:text-slate-300"
                onClick={() => handleClick(index)}
              >
                <p className="text-extrabold text-sm hover:underline">
                  {faq.title}
                </p>
                <ChevronDownIcon
                  className={`text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-400 ${openId === index && "rotate-180"}`}
                />
              </div>
              <div
                className={`overflow-hidden text-sm text-slate-400 transition-all duration-400 ease-out ${
                  openId === index ? "pt-4" : "h-0"
                }`}
              >
                {faq.content}
              </div>
            </div>
          ))}
        </div>

        <h1 className="mt-6 mb-2 text-xl font-bold text-white md:mt-8">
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
