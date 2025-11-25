import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Standard',
    price: 'Free',
    frequency: '',
    description: 'The essential features for everyday financial wellness.',
    features: [
      'Free multi-currency account',
      'Spend globally with great exchange rates',
      'Commission-free stock trading (1 trade/month)',
      'Basic budgeting and analytics tools',
    ],
    cta: 'Get Standard',
  },
  {
    name: 'Premium',
    price: '$7.99',
    frequency: '/month',
    description: 'Elevate your finances with enhanced features and global benefits.',
    features: [
      'Everything in Standard, plus:',
      'Unlimited fee-free currency exchange (weekdays)',
      'Global travel and medical insurance',
      'Discounted airport lounge access',
      '5 commission-free stock trades/month',
    ],
    cta: 'Choose Premium',
    featured: true,
  },
  {
    name: 'Metal',
    price: '$16.99',
    frequency: '/month',
    description: 'The ultimate experience with exclusive rewards and limits.',
    features: [
      'Everything in Premium, plus:',
      'Contactless 18g metal card',
      'Up to 1% cashback on all spending',
      '10 commission-free stock trades/month',
      'Car rental excess insurance',
    ],
    cta: 'Go Metal',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Find the Perfect Plan for You
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Whether you're just starting out or looking for premium financial tools, we have a transparently priced plan designed to match your ambitions. No hidden fees, ever.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.featured ? 'border-primary shadow-2xl scale-105' : ''}`}>
              <CardHeader>
                <CardTitle className="font-headline">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div>
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.frequency}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild variant={tier.featured ? 'default' : 'outline'}>
                    <Link href="#">{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
