import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'Fintech Innovators Summit',
    date: 'March 10, 2025',
    location: 'Online',
    description: 'Join us for a virtual summit where our product leaders will unveil the next generation of financial tools and discuss the future of digital banking and decentralized finance.',
  },
  {
    title: 'Revolut Developer Conference',
    date: 'April 22, 2025',
    location: 'Berlin, Germany',
    description: 'A hands-on conference for developers. Dive deep into our APIs, learn how to build on the Revolut platform, and network with our engineering team and other innovators.',
  },
  {
    title: 'Global Money Management Workshop',
    date: 'May 05, 2025',
    location: 'Virtual Workshop',
    description: 'A practical workshop for freelancers, travelers, and global citizens. Learn strategies for managing multi-currency finances, optimizing transfers, and making the most of your Revolut account.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Connect, Learn, and Innovate with Us
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We host a variety of events, from global summits to hands-on workshops. Join our community to learn from experts, share ideas, and shape the future of finance.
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
                  <Link href="#">Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
