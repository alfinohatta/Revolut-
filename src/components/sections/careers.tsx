import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Careers() {
  return (
    <section id="careers" className="py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Help Us Architect the Future of Finance
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We are a team of digital architects, engineers, and designers building the next dimension of finance. If you are driven, curious, and want to make a real-world impact with virtual tools, we want to hear from you. Explore our open roles and join the financial reconstruction.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#">Browse Blueprints</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
