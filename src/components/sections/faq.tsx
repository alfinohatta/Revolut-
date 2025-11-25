import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Is Revolut a real bank?',
    answer: 'Yes, Revolut Bank UAB is a licensed bank in the European Union, regulated by the Bank of Lithuania. In other regions, Revolut operates under various licenses to provide financial services.',
  },
  {
    question: 'Is my money safe with Revolut?',
    answer: 'Your money is protected by industry-leading security systems. As a licensed bank in the EU, deposits are insured up to €100,000. For other regions, we safeguard your funds in accounts at top-tier banks.',
  },
  {
    question: 'What are the fees for using Revolut?',
    answer: 'Many of our services are free, including sending and receiving money between Revolut users and spending with your card. We charge competitive fees for services like currency exchange above your plan\'s limit and international transfers to non-Revolut accounts. All fees are shown transparently in the app.',
  },
  {
    question: 'How do I get started with Revolut?',
    answer: 'Getting started is easy! Simply download the Revolut app from the App Store or Google Play, sign up in minutes, and you can start using your account right away. You can top up your account with a card or bank transfer.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have questions? We have answers.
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
