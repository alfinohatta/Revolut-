import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'SIGGRAPH: Finance Keynote',
    date: 'March 10, 2025',
    location: 'Online',
    description: 'A deep dive into our next-gen financial rendering pipeline. We’ll showcase our path-tracing technology and discuss the future of decentralized, photorealistic banking.',
  },
  {
    title: 'Revolut 3D: Shader Workshop',
    date: 'April 22, 2025',
    location: 'Berlin, Germany',
    description: 'A hands-on workshop for developers. Learn to write custom shaders for financial instruments, access our material graph, and collaborate with our core rendering team.',
  },
  {
    title: 'Global Asset Projection in VR',
    date: 'May 05, 2025',
    location: 'Virtual Reality',
    description: 'A VR-native workshop on managing multi-currency assets. Learn to manipulate financial data with 6DoF, and optimize asset allocation in a fully immersive environment.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Join Our Technical Symposiums
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From tech demos on advanced rendering to hands-on shader-writing workshops, our events are for those who want to sculpt the future of finance.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{event.title}</CardTitle>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground pt-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p>{event.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="#">View Technical Brief</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
