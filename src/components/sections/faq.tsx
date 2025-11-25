import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How is the financial render engine regulated?',
    answer: 'Our core rendering engine is regulated by the Bank of Lithuania in the EEA. In other regions, we use a distributed rendering model through partner banks to ensure every transaction is path-traced for compliance and structural integrity.',
  },
  {
    question: 'Is my digital asset data encrypted?',
    answer: 'Yes. All data is protected with multi-layered encryption, functioning like a complex material graph where each layer adds to the overall security. In the EEA, assets are also covered by deposit insurance, adding a hardware-level safeguard.',
  },
  {
    question: 'How does the 3D currency exchange model work?',
    answer: 'We render currency exchanges at the interbank rate—the raw, uninterpolated rate. For certain currencies or on weekends, we apply a transparent fee, which is always rendered as a separate material layer for your review before you commit.',
  },
  {
    question: 'What if my physical access key (card) is compromised?',
    answer: 'You can instantly de-rez your card in-app, which nullifies its digital certificate. You can re-rez it if found, or provision a new one. You can also generate virtual, single-use keys with unique cryptographic signatures while you wait.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Technical Whitepaper
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Key specifications of our financial rendering engine, designed for full architectural transparency.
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
