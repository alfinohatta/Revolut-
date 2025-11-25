import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "Revolut has completely transformed how I handle my finances while traveling. The exchange rates are unbeatable, and having a local account in multiple countries is incredible.",
    name: "Alex Thompson",
    title: "Digital Nomad & Photographer",
  },
  {
    quote: "The budgeting tools are so intuitive. I finally feel in control of my spending. Plus, the disposable virtual cards make me feel so much more secure when shopping online.",
    name: "Samantha Ruiz",
    title: "Freelance Graphic Designer",
  },
  {
    quote: "Investing in stocks used to feel so intimidating, but Revolut makes it incredibly easy and accessible. I started with a small amount and have been growing my portfolio ever since.",
    name: "Ben Carter",
    title: "Student & Aspiring Investor",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Loved by Millions, Worldwide
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Don't just take our word for it. Hear from customers who are using Revolut to build a better financial future.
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
