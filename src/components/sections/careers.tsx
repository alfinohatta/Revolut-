import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Careers() {
  return (
    <section id="careers" className="py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Join the Core Rendering Team
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We are a team of rendering engineers, technical artists, and system architects building the next-generation pipeline for digital finance. If you have a passion for high-fidelity graphics and want to solve complex real-world problems, we want to see your portfolio.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#">Browse Open Roles</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
