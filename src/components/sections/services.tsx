import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Landmark, Coins, Globe, ShieldCheck, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Global Accounts',
    description: 'Hold and exchange 30+ currencies in-app. Send and receive money internationally with low fees and great exchange rates.',
  },
  {
    icon: <CreditCard className="h-10 w-10 text-primary" />,
    title: 'Smarter Cards',
    description: 'Get virtual and physical cards with advanced security. Freeze cards, set limits, and spend safely online with disposable virtual cards.',
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Wealth & Investing',
    description: 'Invest in stocks, crypto, and commodities from as little as $1. Build your portfolio and grow your wealth, all from one app.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            A New World of Financial Control
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From daily spending and saving, to investing and traveling, Revolut gives you the tools to take control of your financial life.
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
