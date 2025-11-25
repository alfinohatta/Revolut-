import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, LineChart, Lock } from 'lucide-react';

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Global Spending & Transfers',
    description: 'Get a multi-currency account to spend abroad in over 150 currencies with the real exchange rate. Send money internationally with low, transparent fees. It’s your money, border-free.',
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: 'Trading & Investments',
    description: 'Start building your wealth from just $1. Invest in stocks, crypto, and commodities effortlessly. We provide the tools and insights to help you make smarter investment decisions. Capital at risk.',
  },
  {
    icon: <Lock className="h-10 w-10 text-primary" />,
    title: 'Uncompromising Security',
    description: "Your security is our top priority. We use cutting-edge fraud protection systems, customizable security features like freezable cards, and disposable virtual cards for your peace of mind.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            One App, All Things Money
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From everyday spending to long-term investing, we've engineered a suite of services to give you complete financial control.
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
