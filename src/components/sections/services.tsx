import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Landmark, Coins, Globe, ShieldCheck, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Borderless Transactions',
    description: 'Effortlessly hold, exchange, and send over 30 currencies at market-leading rates. Pay like a local, send money to friends instantly, and receive payments from anywhere without friction.',
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Democratized Investing',
    description: 'Access global equity markets, cryptocurrencies, and commodities from a single interface. With fractional shares, you can start building a diverse portfolio with any amount. Capital at risk.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Proactive Security Control',
    description: 'Take command of your card security. Instantly freeze and unfreeze cards, set granular spending limits, and generate single-use virtual cards for ultimate protection during online checkouts.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            A Smarter Financial Toolkit
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Your financial life is multifaceted. Your financial app should be too. We provide a suite of powerful, integrated tools designed to give you clarity and control.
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
