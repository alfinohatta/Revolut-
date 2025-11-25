import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Careers() {
  return (
    <section id="careers" className="py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Help Us Build the Future of Finance
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We're a team of passionate and ambitious people on a mission to change the way the world does money. If you're driven, curious, and want to make a real impact, we want to hear from you. Explore our open roles and join the financial revolution.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#">Explore Open Roles</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
