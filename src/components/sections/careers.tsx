import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Careers() {
  return (
    <section id="careers" className="py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Build the Future of Finance With Us
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We are a team of builders, creators, and boundary-pushers, united by a single, ambitious goal: to revolutionize the world's relationship with money. We operate on a global scale, but our focus is sharp. If you are driven by complex challenges and have a passion for creating products that empower millions, your next career chapter could be here.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#">Explore Open Positions</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
