import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How is my money protected if Revolut is not a traditional bank?',
    answer: 'Your funds are secured through a process called "safeguarding." This means your money is held in dedicated accounts at our partner banks, completely separate from our own operational funds. In the EU and UK, eligible deposits are also covered by national deposit guarantee schemes up to €100,000.',
  },
  {
    question: 'What happens if I lose my phone? Can someone access my account?',
    answer: 'Your account is protected by multiple layers of security. Access requires your passcode, fingerprint, or facial recognition. If your phone is lost, you can instantly block your account by logging in on another device or contacting our support. Your funds remain secure.',
  },
  {
    question: 'Are there any hidden fees for exchanging currency?',
    answer: 'Transparency is a cornerstone of our service. We show you the real-time exchange rate before you confirm any transaction. We don\'t add a markup on weekdays for most currencies (a small, fixed percentage fee applies on weekends to account for market volatility). Any fee is clearly displayed upfront.',
  },
  {
    question: 'How does "Capital at risk" apply to investments?',
    answer: 'This is a standard advisory for all investment products. It means that the value of your investments (stocks, crypto, etc.) can go down as well as up, and you could get back less than you invested. Unlike a savings account, investment returns are not guaranteed.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Your Questions, Answered with Clarity
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We aim for absolute transparency in everything we do. Here are detailed answers to the important questions we are often asked.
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
