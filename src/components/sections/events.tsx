import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'Webinar: Intro to Crypto Investing',
    date: 'October 25, 2024',
    location: 'Online',
    description: 'Learn the basics of cryptocurrency and how to get started with trading on Revolut.',
  },
  {
    title: 'Revolut Community Meetup: London',
    date: 'November 12, 2024',
    location: 'London, UK',
    description: 'Join us for an evening of networking with other Revolut users and the team.',
  },
  {
    title: 'Future of Finance Summit',
    date: 'December 5, 2024',
    location: 'Virtual Event',
    description: 'A full-day summit featuring industry leaders discussing the latest trends in fintech.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Join Our Events
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Connect with the community and learn from experts at our upcoming events.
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
                  <Link href="#">Register Now</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
