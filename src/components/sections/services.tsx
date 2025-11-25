import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, LineChart, Lock } from 'lucide-react';

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Holographic Global View',
    description: 'Project a real-time, 3D map of your multi-currency accounts. Watch as funds move across textured landscapes, rendered with accurate exchange rates and transparent transactional data.',
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: 'Asset Architectural Modeling',
    description: 'Construct and visualize your investment portfolio as a dynamic 3D structure. Analyze market physics, stress-test your assets, and watch your wealth architecture grow in real-time. Capital is a material at risk.',
  },
  {
    icon: <Lock className="h-10 w-10 text-primary" />,
    title: 'Multi-Layered Security Rendering',
    description: "Your security is rendered with multiple layers of protection. We use cryptographic textures, biometric wireframes, and real-time threat simulation to create an impenetrable digital fortress for your funds.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            A Hyper-Realistic Financial Toolkit
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From basic wireframes to complex financial simulations, our services are designed to give you an unprecedented sense of control and realism.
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
