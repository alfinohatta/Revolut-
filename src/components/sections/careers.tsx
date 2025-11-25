import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Careers() {
  return (
    <section id="careers" className="py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Join the Financial Revolution
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We're not just building a product; we're creating a movement. Our team is made up of relentless problem-solvers and ambitious thinkers from every corner of the globe, united by a mission to create a radically better financial world. If you thrive on challenges, question the status quo, and want your work to make a tangible difference for millions, you'll fit right in.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#">Discover Your Next Role</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
