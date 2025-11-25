import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Landmark, Coins, Globe, ShieldCheck, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Global Payments',
    description: 'Pay and get paid around the world without the terrible exchange rates. Hold over 30 currencies and transfer money to other Revolut users instantly, for free.',
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Smarter Investing',
    description: 'Start building your wealth from just $1. Invest in thousands of stocks, crypto, and commodities with low, transparent fees. Your portfolio, all in one place. Capital at risk.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Ultimate Security',
    description: 'Control your financial life with award-winning security features. Freeze your cards, set spending limits, and use single-use virtual cards for secure online shopping.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Everything You Need for Your Money
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We're more than just an account. We're a complete toolkit for your financial life, giving you control and visibility you've never had before.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
              <CardHeader className="p-0">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  {service.icon}
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-4">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
