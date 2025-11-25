import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "I used to dread sending money to my family overseas. The fees were outrageous. With Revolut, it's instant, almost free, and I know exactly how much they'll receive. It's a lifesaver.",
    name: "Marco Bianchi",
    title: "Freelance Designer",
  },
  {
    quote: "Revolut isn't just a bank, it's my financial command center. Budgeting, saving vaults, stock trading... I manage my entire financial life from this one app. The control it gives me is unparalleled.",
    name: "Samantha Jones",
    title: "Marketing Manager",
  },
  {
    quote: "The metal card is more than just a cool gimmick; the cashback is a serious perk. I've earned back hundreds of dollars just by using my card for daily expenses. It's the best card I've ever had.",
    name: "David Chen",
    title: "Tech Entrepreneur",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Real Stories from Our Community
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We're proud to serve over 40 million customers. Here’s how Revolut is making a difference in their financial lives.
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
