import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Careers() {
  return (
    <section id="careers" className="py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Join a Team That's Building Tomorrow
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We are a collective of thinkers, builders, and innovators on a mission to create a better financial world. If you thrive on solving complex problems and want to build products that have a real, positive impact on millions, Revolut is the place for you.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#">View Current Openings</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
