import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "Revolut has been a game-changer for my international business. The currency exchange rates are fantastic, and I save a fortune on transfer fees. The app is incredibly easy to use.",
    name: "Elena Rodriguez",
    title: "Founder, Artisan Imports",
  },
  {
    quote: "As a frequent traveler, Revolut is my go-to app. From the travel insurance to airport lounge access, it makes my journeys so much smoother. I wouldn't leave home without it.",
    name: "Ben Carter",
    title: "Travel Blogger & Photographer",
  },
  {
    quote: "I've just started my investment journey, and Revolut made it so simple and accessible. I love that I can manage my stocks, crypto, and savings all in one place. It's empowering!",
    name: "Mei Lin",
    title: "Software Developer",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Don't Just Take Our Word For It
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Hear from our 40M+ satisfied customers across the globe who are building better financial futures with Revolut.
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
