import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    title: 'DeFi Decoded: A Masterclass',
    date: 'December 05, 2024',
    location: 'Virtual Livestream',
    description: 'Join our Head of Crypto for a comprehensive breakdown of decentralized finance. We will cover staking, liquidity pools, and the future of on-chain assets.',
  },
  {
    title: 'Founder Series: Scaling a Fintech',
    date: 'December 18, 2024',
    location: 'New York, NY',
    description: 'An intimate evening with our CEO. Hear the unfiltered story of Revolut\'s growth, the challenges faced, and the vision for the next decade of financial innovation.',
  },
  {
    title: 'Workshop: Cross-Border Business',
    date: 'January 22, 2025',
    location: 'Online Workshop',
    description: 'A hands-on session for entrepreneurs and freelancers. Learn strategies to manage international clients, optimize currency exchange, and streamline global payroll with Revolut Business.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Connecting Minds, Shaping Finance
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Engage with our team, industry pioneers, and fellow community members at our curated events. Let's discuss, debate, and design the future of money, together.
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
                  <Link href="#">Learn More & RSVP</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
