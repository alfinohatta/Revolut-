import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative h-[80vh] min-h-[500px] w-full bg-primary">
      <div className="absolute inset-0 bg-black/50" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Physically-Based Rendering for Your Finances
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-neutral-200 sm:text-xl">
          Move beyond abstract models. Our engine applies physically-based rendering (PBR) to your financial data, simulating how light interacts with assets. Experience your portfolio with photorealistic precision, from the metallic sheen of stocks to the subsurface scattering of bonds.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#contact">Render Your Financial Scene</Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
            <Link href="#services">Explore the Render Farm</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
