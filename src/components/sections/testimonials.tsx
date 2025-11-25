import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "Switching my freelance business to Revolut cut my international payment fees by 90%. The multi-currency accounts are a game-changer for anyone with global clients.",
    name: "Marcus Holloway",
    title: "UX Consultant",
  },
  {
    quote: "The single-use virtual cards are my go-to for online shopping. It's a simple feature that provides incredible peace of mind against data breaches. I feel so much safer.",
    name: "Jia Li",
    title: "E-commerce Entrepreneur",
  },
  {
    quote: "As a family, we use Revolut Junior to teach our kids about money. They love having their own card, and we love the control and visibility it gives us over their spending.",
    name: "David Chen",
    title: "Parent & Software Engineer",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Real Stories, Real Impact
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our greatest achievements are the financial goals our customers reach. We are proud to be a part of their journey.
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
