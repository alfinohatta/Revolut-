import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, Users } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'Fintech Demystified: A Beginner\'s Guide',
    date: 'November 5, 2024',
    location: 'Online Webinar',
    description: 'Join our experts for a free webinar covering the latest trends and innovations in financial technology. Perfect for students and professionals alike.',
  },
  {
    title: 'Revolut Community Meetup: Berlin',
    date: 'November 21, 2024',
    location: 'Berlin, Germany',
    description: 'An exclusive evening of networking with the Revolut team and fellow users. Get a sneak peek at upcoming features and share your feedback.',
  },
  {
    title: 'Global Wealth Management Summit',
    date: 'December 10, 2024',
    location: 'Virtual Conference',
    description: 'A full-day virtual summit featuring keynote speakers from the world\'s leading financial institutions, discussing the future of wealth and investing.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Connect and Learn at Our Events
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From local meetups to global summits, our events are designed to bring our community together and foster financial knowledge.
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
                  <Link href="#">Learn More & Register</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
