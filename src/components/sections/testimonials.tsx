import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    quote: "Revolut has completely changed how I handle my finances, especially when traveling. The exchange rates are unbeatable and the app is so intuitive!",
    name: "Alex Johnson",
    title: "World Traveler",
    avatarId: "testimonial-avatar-1",
  },
  {
    quote: "As a freelancer, getting paid from international clients used to be a headache. With Revolut, it's fast, cheap, and simple. I can't imagine my business without it.",
    name: "Samantha Lee",
    title: "Freelance Designer",
    avatarId: "testimonial-avatar-2",
  },
  {
    quote: "Investing in crypto felt intimidating, but Revolut made it accessible and easy to start. I love being able to manage my investments and spending in one place.",
    name: "David Chen",
    title: "Tech Enthusiast",
    avatarId: "testimonial-avatar-3",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Loved by Millions Worldwide
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our users have to say.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => {
            const avatarImage = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
            return (
              <Card key={testimonial.name} className="p-6">
                <CardContent className="p-0">
                  <p className="text-muted-foreground mb-6">"{testimonial.quote}"</p>
                  <div className="flex items-center">
                    <Avatar className="h-12 w-12 mr-4">
                      {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />}
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
