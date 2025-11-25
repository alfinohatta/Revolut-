import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How does Revolut protect my money?',
    answer: 'Your security is our top priority. We use cutting-edge fraud detection systems, including machine learning algorithms and a dedicated security team. In jurisdictions like the EU and UK, your eligible deposits are protected by deposit guarantee schemes. In others, we use safeguarding in accounts at top-tier banks, meaning your money is always kept separate from our own.',
  },
  {
    question: 'What are the real benefits of using Revolut abroad?',
    answer: 'Traditional banks often charge high foreign transaction fees and offer poor exchange rates. With Revolut, you can spend in over 150 currencies at the real-time interbank exchange rate, with no hidden fees on weekdays (a small markup applies on weekends). It means more of your money stays in your pocket, making travel significantly cheaper.',
  },
  {
    question: 'Is it difficult to switch to Revolut?',
    answer: 'Not at all! Opening an account takes just a few minutes through our app. You can top up instantly with your existing debit card and start spending right away with a virtual card. We provide you with local account details (like an IBAN for Europe) to easily receive your salary or other payments.',
  },
  {
    question: 'Can I really invest in stocks and crypto with Revolut?',
    answer: 'Yes. We believe everyone should have access to wealth-building tools. Revolut allows you to invest in fractional shares of global companies, cryptocurrencies, and commodities, starting from just $1. It\'s a simple, low-cost way to start building a diversified investment portfolio. Capital at risk.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Clearing Up Your Curiosities
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We believe in complete transparency. Here are straightforward answers to some of the most common questions our users have.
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
