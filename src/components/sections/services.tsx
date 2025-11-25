import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Landmark, ShieldCheck, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: <Landmark className="h-10 w-10 text-primary" />,
    title: 'Unified Global Accounts',
    description: 'A single account for all your financial needs. Hold multiple currencies, get local bank details in different countries, and manage your money as if you were a local, no matter where you are.',
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Effortless Wealth Creation',
    description: 'Invest in stocks, commodities, and digital assets with just a few taps. We provide the tools and access you need to start building wealth on your own terms, with low fees and no complexity. Capital at risk.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Advanced Fraud Prevention',
    description: 'Our award-winning security systems work around the clock to protect your account. With features like disposable virtual cards and instant transaction alerts, you have total control over your financial safety.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Finance, Re-engineered
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We have dismantled the complexities of traditional banking to offer a suite of intuitive, powerful tools. Everything you need, all in one place.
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
