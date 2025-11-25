import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "The global illumination model for my assets is mind-blowing. I can see the financial 'light' of my US stocks casting a subtle but realistic reflection on my European bonds. It's finance imitating life.",
    name: "Javier Solis",
    title: "Lighting Artist",
  },
  {
    quote: "I used to see my portfolio as a spreadsheet. Now, I see it as a complex procedural structure. The ability to add tessellation and displacement maps to my risk models has given me an entirely new level of control.",
    name: "Yuki Tanaka",
    title: "Technical Director",
  },
  {
    quote: "The path-traced rendering with caustics is not just a feature; it’s a paradigm shift. Seeing my cashback rendered as actual light refractions from my spending has made my financial activity feel tangible and real.",
    name: "Chloe Dubois",
    title: "VFX Compositor",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Peer Reviews from Our Render Farm
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Feedback from the technical artists and directors who are using our engine to build their financial futures.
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
