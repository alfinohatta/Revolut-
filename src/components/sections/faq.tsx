import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Is Revolut a real bank?',
    answer: 'In many regions, yes. Revolut Bank UAB is a licensed bank in the European Union. In other regions like the UK and US, we operate as a financial technology company under specific regulations, using partner banks to hold customer funds via safeguarding.',
  },
  {
    question: 'How do you make money if your fees are so low?',
    answer: 'Our business model is diversified. We generate revenue from subscription fees (Premium and Metal), payment processing fees for businesses, interchange fees from card transactions, and providing ancillary services like insurance and wealth management.',
  },
  {
    question: 'Can I use Revolut to get paid by my employer?',
    answer: 'Absolutely. You can receive your salary directly into your Revolut account. Simply provide your employer with your local account details (like an IBAN for Europe or account/routing number for the US), which you can find in the app.',
  },
  {
    question: 'What does it mean that the value of investments can go down?',
    answer: 'This is a fundamental principle of investing, often referred to as market risk. Unlike cash in a savings account, the value of stocks, commodities, or cryptocurrencies fluctuates based on market demand. It is possible to lose some or all of your initial investment.',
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
            Clarity and transparency are core to our mission. Here are straightforward answers to some common inquiries.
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
