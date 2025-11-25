import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, LineChart, Lock } from 'lucide-react';

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Global Illumination Asset Mapping',
    description: 'Our engine renders your multi-currency portfolio with a global illumination model, simulating the way assets cast shadows and reflect value onto each other in a dynamic, interconnected financial ecosystem.',
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: 'Procedural Portfolio Generation',
    description: 'Define a set of rules and let our system procedurally generate diversified investment structures. We use fractal noise and procedural algorithms to create complex, resilient, and organic asset allocations tailored to your risk profile.',
  },
  {
    icon: <Lock className="h-10 w-10 text-primary" />,
    title: 'Tessellated Security Layers',
    description: "We apply dynamic tessellation to our security protocols. As threats are detected, the geometric complexity of our firewalls increases in real-time, creating an infinitely detailed and adaptive defense mesh to protect your capital.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            A High-Poly Financial Modeling Suite
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our toolset provides the vertices, polygons, and shaders necessary to construct a hyper-realistic financial presence.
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
