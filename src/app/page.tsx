import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Pricing from '@/components/sections/pricing';
import Testimonials from '@/components/sections/testimonials';
import Partners from '@/components/sections/partners';
import Events from '@/components/sections/events';
import Faq from '@/components/sections/faq';
import Careers from '@/components/sections/careers';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Testimonials />
        <Partners />
        <Events />
        <Faq />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
