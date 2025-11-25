import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "It felt like switching from a 2D map to a full 3D globe. Seeing my international funds move in real-time with realistic exchange rates is a game-changer for my nomadic lifestyle.",
    name: "Marco Vega",
    title: "3D Environment Artist",
  },
  {
    quote: "The asset modeling tools are incredible. I'm not just looking at a list of stocks; I'm building a virtual portfolio, stress-testing its structure, and watching it evolve. It’s financial architecture.",
    name: "Aisha Khan",
    title: "Project Manager",
  },
  {
    quote: "I used to be intimidated by investing. Now I feel like I'm playing a high-fidelity simulation where I can make decisions with clarity. The 'ray-traced' cashback is a brilliant touch!",
    name: "Leo Kim",
    title: "UX Designer & Real-time Visualizer",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Real Feedback from Digital Architects
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Don't just take our schematic for it. Hear from users who are rendering their financial futures with Revolut 3D.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-6">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
