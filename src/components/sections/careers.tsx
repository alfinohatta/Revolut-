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
            We are a diverse, global team of innovators, dreamers, and doers who are passionate about building the future of finance. We hire the best and brightest, and we empower them to make a real impact. If you're excited by the challenge of revolutionizing an industry and want to be part of a fast-paced, high-growth company, we want to hear from you.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#">Explore Our Open Roles</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
