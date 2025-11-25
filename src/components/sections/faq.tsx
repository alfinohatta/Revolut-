import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How is Revolut regulated?',
    answer: 'Revolut is a licensed bank in the European Economic Area, regulated by the Bank of Lithuania. In other regions, we partner with licensed banks and are regulated by local authorities to ensure your funds are safeguarded and our services comply with all requirements.',
  },
  {
    question: 'Are my deposits protected?',
    answer: 'Yes. In the EEA, eligible deposits are protected by the Lithuanian State Company "Deposit and Investment Insurance". In other regions like the UK and US, your money is protected through safeguarding at our partner banks.',
  },
  {
    question: 'How does currency exchange work?',
    answer: "We offer foreign exchange at the interbank exchange rate, which is the rate banks use to trade with each other. We add a small, transparent fee on weekends and for certain currencies, which you'll always see before you confirm a transaction.",
  },
  {
    question: 'What happens if I lose my card?',
    answer: 'You can instantly freeze your card in the Revolut app to prevent any unauthorized transactions. You can then unfreeze it if you find it, or order a new one directly from the app. You can also use virtual cards while you wait for your new physical card to arrive.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Your Questions, Answered
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We believe in complete transparency. Here are some of the most common questions we get about our services.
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
