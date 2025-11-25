import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'SIGGRAPH for Finance',
    date: 'March 10, 2025',
    location: 'Online',
    description: 'Join our digital keynote where lead architects will demo the next-gen rendering engine for financial tools and discuss the future of decentralized, 3D banking.',
  },
  {
    title: 'Revolut 3D: Dev Day',
    date: 'April 22, 2025',
    location: 'Berlin, Germany',
    description: 'A hands-on workshop for developers. Get direct access to our APIs, learn to build financial models on our platform, and collaborate with our core rendering team.',
  },
  {
    title: 'Global Asset Projection Workshop',
    date: 'May 05, 2025',
    location: 'Virtual Reality',
    description: 'A practical VR workshop for digital nomads and global citizens. Learn to project and manage multi-currency assets and optimize your financial models in real-time.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Model, Texture, and Animate with Us
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We host events from global tech demos to hands-on modeling workshops. Join our community to learn from experts, share your builds, and sculpt the future of finance.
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
                  <Link href="#">View Blueprint</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
