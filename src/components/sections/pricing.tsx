import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Standard',
    price: 'Free',
    frequency: '',
    description: 'Core tools for daily financial management and global spending.',
    features: [
      'Fee-free multicurrency account',
      'Spend in 150+ currencies at the interbank rate',
      'Limited commission-free stock trading',
      'Automated budgeting and spending analytics',
    ],
    cta: 'Start with Standard',
  },
  {
    name: 'Premium',
    price: '$7.99',
    frequency: '/month',
    description: 'For the frequent traveler and savvy investor.',
    features: [
      'All Standard features, plus:',
      'Higher limits on fee-free currency exchange',
      'Comprehensive overseas travel and medical insurance',
      'Priority customer support',
      'Increased commission-free stock trades',
    ],
    cta: 'Upgrade to Premium',
    featured: true,
  },
  {
    name: 'Metal',
    price: '$16.99',
    frequency: '/month',
    description: 'The definitive Revolut experience with exclusive rewards.',
    features: [
      'All Premium features, plus:',
      'Exquisitely crafted 18g metal card',
      'Generous cashback on all card payments',
      'Highest limits for trades and exchanges',
      'Complimentary airport lounge access',
    ],
    cta: 'Experience Metal',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            A Plan for Every Financial Journey
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our pricing is as transparent as our exchange rates. Choose the plan that aligns with your lifestyle and financial goals, with the freedom to upgrade anytime.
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
