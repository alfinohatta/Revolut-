import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Standard Mesh',
    price: 'Free',
    frequency: '',
    description: 'A low-poly framework for your essential financial rendering.',
    features: [
      'Basic multi-currency wireframe',
      'Standard-definition global spending',
      'Commission-free stock trading (vertex limits apply)',
      'Basic analytical rendering tools',
    ],
    cta: 'Start Building',
  },
  {
    name: 'HD Texture Pack',
    price: '$7.99',
    frequency: '/month',
    description: 'Upgrade your financial world with high-resolution textures.',
    features: [
      'All Standard features, plus:',
      'Higher resolution for no-fee currency exchange',
      'Procedurally generated travel insurance textures',
      'Priority rendering in support queues',
      'Exclusive metallic card shaders',
    ],
    cta: 'Apply HD Textures',
    featured: true,
  },
  {
    name: 'Real-Time Ray Tracing',
    price: '$16.99',
    frequency: '/month',
    description: 'The ultimate immersive experience with photorealistic lighting.',
    features: [
      'All HD features, plus:',
      'A solid 18g ray-traced metal card',
      'Dynamic reflections (cashback) on all payments',
      'Unlimited, un-throttled stock trading simulation',
      'Global illumination for you and a friend in airport lounges',
    ],
    cta: 'Enable Ray Tracing',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Choose Your Rendering Fidelity
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Transparent pricing for your financial engine. No hidden polygons. Select a plan that defines the resolution of your financial universe.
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
