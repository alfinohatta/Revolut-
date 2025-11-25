import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Standard',
    price: 'Free',
    frequency: '',
    description: 'Essential features for everyday financial needs.',
    features: [
      'Fee-free Euro IBAN account',
      'Spend globally in over 150 currencies',
      'Basic access to stock and crypto trading',
      'Expense tracking and categorization tools',
    ],
    cta: 'Get Started for Free',
  },
  {
    name: 'Premium',
    price: '$7.99',
    frequency: '/month',
    description: 'Enhanced benefits for the savvy global citizen.',
    features: [
      'All Standard features, plus:',
      'Increased limits on no-fee currency exchange',
      'Global travel and medical insurance coverage',
      '24/7 priority customer support',
      'Discounted airport lounge access',
    ],
    cta: 'Choose Premium',
    featured: true,
  },
  {
    name: 'Metal',
    price: '$16.99',
    frequency: '/month',
    description: 'The ultimate financial tool with exclusive perks.',
    features: [
      'All Premium features, plus:',
      'Exclusive 18g reinforced steel card',
      'Up to 1% cashback on all card spending',
      'Unlimited commission-free stock trades',
      'Complimentary access to over 1,000 airport lounges',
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
            Transparent Plans for Every Ambition
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            No hidden fees. No confusing jargon. Just straightforward plans that grow with you. Choose the one that fits your life.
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
