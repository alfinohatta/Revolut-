import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "As a digital nomad, Revolut is indispensable. I manage five different currency balances seamlessly and the travel insurance saved me when my flight was cancelled. I never leave home without it.",
    name: "Elena Vasi",
    title: "Remote Developer",
  },
  {
    quote: "I finally dipped my toes into stock investing thanks to Revolut. The app made it so simple and accessible. Watching my small investments grow has been incredibly empowering.",
    name: "Ben Carter",
    title: "Graphic Designer",
  },
  {
    quote: "The cashback from my Metal card covers my subscription fee and then some. It’s a no-brainer. The card feels amazing and the benefits are practical and valuable. Highly recommended.",
    name: "Aisha Khan",
    title: "Project Manager",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            From the People We Serve
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our motivation comes from the success and satisfaction of our 40-million-strong global community. Here are some of their stories.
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
