import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Landmark, Coins } from 'lucide-react';

const services = [
  {
    icon: <Landmark className="h-10 w-10 text-primary" />,
    title: 'Global Payments',
    description: 'Send and receive money instantly in over 200 countries. Transfer funds to friends or pay bills with just a few taps.',
  },
  {
    icon: <Coins className="h-10 w-10 text-primary" />,
    title: 'Crypto Trading',
    description: 'Buy, sell, and hold cryptocurrencies like Bitcoin and Ethereum. Start investing with as little as $1.',
  },
  {
    icon: <CreditCard className="h-10 w-10 text-primary" />,
    title: 'Smart Cards',
    description: 'Get virtual and physical cards with advanced security features. Freeze your card, set spending limits, and more, all from the app.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Everything You Need to Be Financially Healthy
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover a world of financial services designed for your modern life.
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
