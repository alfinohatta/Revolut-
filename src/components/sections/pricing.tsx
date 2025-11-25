import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Wireframe Model',
    price: 'Free',
    frequency: '',
    description: 'A foundational low-poly structure for your financial world.',
    features: [
      'Basic geometric primitives for accounts',
      'Flat-shaded global transactions',
      'Limited subdivision surface trading',
      'Vertex-snapping analytics tools',
    ],
    cta: 'Construct Wireframe',
  },
  {
    name: 'Textured UV Map',
    price: '$7.99',
    frequency: '/month',
    description: 'Apply detailed texture maps and shaders to your assets.',
    features: [
      'All Wireframe features, plus:',
      'High-resolution procedural textures for currencies',
      'Normal mapping for detailed travel insurance',
      'Anisotropic filtering for support queues',
      'Physically-based metallic card materials',
    ],
    cta: 'Apply Textures',
    featured: true,
  },
  {
    name: 'Path-Traced Render',
    price: '$16.99',
    frequency: '/month',
    description: 'The definitive photorealistic experience with full light simulation.',
    features: [
      'All Textured features, plus:',
      'A solid 18g card with subsurface scattering',
      'Caustic reflections (cashback) on all transactions',
      'Unlimited, non-throttled market simulations',
      'Global illumination for you and a guest in airport lounges',
    ],
    cta: 'Enable Path Tracing',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Define Your Level of Detail (LOD)
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Choose the rendering complexity that matches your financial ambition. From basic geometry to full path-traced photorealism.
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
