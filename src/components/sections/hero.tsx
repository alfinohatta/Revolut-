import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative h-[80vh] min-h-[500px] w-full bg-primary">
      <div className="absolute inset-0 bg-black/50" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Sculpt Your Financial Reality in Three Dimensions
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-neutral-200 sm:text-xl">
          Escape the flat world of traditional finance. We provide hyper-realistic tools to model, render, and interact with your money in a fully immersive digital environment. Experience your finances with unprecedented depth and clarity.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#contact">Render Your Account</Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
            <Link href="#services">Explore the Toolkit</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
