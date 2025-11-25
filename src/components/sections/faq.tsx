import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How is the Revolut 3D financial engine regulated?',
    answer: 'Revolut is a licensed bank in the EEA, with our core engine regulated by the Bank of Lithuania. In other regions, our platform renders services through partner banks and local authorities to ensure every transaction is structurally sound and compliant.',
  },
  {
    question: 'Is my digital asset data protected?',
    answer: 'Yes. In the EEA, eligible assets are protected by deposit insurance schemas. In other regions like the UK and US, your money is safeguarded through a multi-layered security mesh at our partner banks.',
  },
  {
    question: 'How does the 3D currency exchange model work?',
    answer: 'We render currency exchanges at the interbank rate—the raw rate banks use for trading. We apply a transparent material fee on weekends and for certain currencies, which is always rendered for your review before you commit to a transaction.',
  },
  {
    question: 'What if I lose my physical access key (card)?',
    answer: 'You can instantly de-rez your card in the Revolut app to prevent any unauthorized access. You can re-rez it if found, or provision a new one directly from the app. You can also generate virtual, single-use keys while you await your new physical card.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Technical Specifications, Answered
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We believe in fully transparent architecture. Here are some of the most common questions we get about our financial rendering engine.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
