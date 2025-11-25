import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'Future of Finance: Web3 & DeFi',
    date: 'November 12, 2024',
    location: 'Online Webinar',
    description: 'Dive deep into the world of decentralized finance and Web3 with our leading product managers. Explore how these technologies are shaping the next generation of financial services.',
  },
  {
    title: 'Revolut Innovators Meetup: London',
    date: 'November 28, 2024',
    location: 'London, UK',
    description: 'Connect with fellow Revolut power-users and our development team. Get hands-on with unreleased features and help shape the future of the Revolut app.',
  },
  {
    title: 'Global Payments Masterclass',
    date: 'December 15, 2024',
    location: 'Virtual Workshop',
    description: 'A practical workshop for freelancers and small businesses on optimizing international payments, minimizing fees, and managing multi-currency accounts effectively.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Where Finance Meets the Future
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Join our exclusive events to gain insights from industry leaders, network with innovators, and get a firsthand look at the future we're building.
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
                  <Link href="#">Reserve Your Spot</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
