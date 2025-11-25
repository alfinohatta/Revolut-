import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'Webinar: The Future of SME Banking',
    date: 'January 15, 2025',
    location: 'Online',
    description: 'Explore how Revolut Business is equipping small and medium-sized enterprises with the tools to compete on a global scale, from multi-currency accounts to automated invoicing.',
  },
  {
    title: 'Tech Talk: Building Secure FinTech',
    date: 'February 02, 2025',
    location: 'London, UK',
    description: 'A deep dive with our engineering leads into the architecture and security principles that underpin the Revolut platform, protecting millions of users from fraud.',
  },
  {
    title: 'Community Meetup: Crypto & DeFi',
    date: 'February 28, 2025',
    location: 'Virtual Event',
    description: 'Join a community discussion on the latest trends in decentralized finance and the role of digital assets in modern investment portfolios. Hosted by our crypto product team.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Join the Conversation
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From technical deep-dives to community discussions, our events are where the future of finance is shaped. Connect with our team and your peers.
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
                  <Link href="#">Register Your Interest</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
