import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Standard',
    price: 'Free',
    frequency: '',
    description: 'Perfect for getting started with smarter spending and saving.',
    features: [
      'Free UK & Euro IBAN account',
      'Spend in 150+ currencies at the interbank rate',
      'Low-fee crypto and commodity trading',
      '24/7 in-app support',
    ],
    cta: 'Get Started for Free',
  },
  {
    name: 'Premium',
    price: '$7.99',
    frequency: '/month',
    description: 'Unlock more benefits and higher limits for your global lifestyle.',
    features: [
      'Everything in Standard, plus:',
      'Higher limits on fee-free currency exchange',
      'Overseas medical and travel insurance',
      'Discounted airport lounge access',
      'Priority customer support',
    ],
    cta: 'Upgrade to Premium',
    featured: true,
  },
  {
    name: 'Metal',
    price: '$16.99',
    frequency: '/month',
    description: 'The ultimate Revolut experience with exclusive rewards.',
    features: [
      'Everything in Premium, plus:',
      'Exclusive 18g solid metal card',
      'Up to 1% cashback on all card payments',
      'Commission-free stock trading (limits apply)',
      'Complimentary lounge access for you and a friend',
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
            Flexible Plans for Every Need
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From everyday spending to building long-term wealth, we have a plan that fits your financial journey. All transparently priced.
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
