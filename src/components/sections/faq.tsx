import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Is Revolut a real bank?',
    answer: 'Yes, Revolut Bank UAB is a licensed bank in the European Union, regulated by the Bank of Lithuania and the European Central Bank. In other regions, Revolut operates under various licenses to provide financial services, working with partner banks to protect your funds.',
  },
  {
    question: 'Is my money safe with Revolut?',
    answer: 'Your money is protected by industry-leading, multi-layered security systems. As a licensed bank in the EU, deposits are insured up to €100,000 under the deposit guarantee scheme. For other regions, we safeguard your funds in segregated accounts at top-tier banks.',
  },
  {
    question: 'Can I use Revolut when I travel?',
    answer: 'Absolutely! Revolut is designed for travelers. You can spend in over 150 currencies at the real exchange rate, with low fees. Many of our plans also include travel insurance, lounge access, and other perks to make your journey smoother.',
  },
  {
    question: 'How do I get started with Revolut?',
    answer: 'Getting started is easy! Simply download the Revolut app from the App Store or Google Play, sign up in minutes with your phone number and a valid ID, and you can start using your account right away. You can top up your account with a card or bank transfer.',
  },
  {
    question: 'What makes Revolut different from a traditional bank?',
    answer: 'Revolut is a financial technology company, not a traditional bank. This means we can innovate faster and offer a wider range of digital-first services like crypto trading, commission-free stock trading, and instant payments, all within a single, user-friendly app.',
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
            Find answers to common questions about our services, security, and how to get started.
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
