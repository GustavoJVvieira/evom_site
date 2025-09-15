import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Jane Doe",
    course: "Digital Marketing Masterclass",
    text: "This platform is a game-changer. The courses are top-notch, and the instructors are industry experts. I've learned so much and already see a huge impact on my career.",
    avatarId: "testimonial-1",
    rating: 5,
  },
  {
    id: 2,
    name: "John Smith",
    course: "The Complete Web Developer Course",
    text: "I went from zero coding knowledge to building my own web applications. Evolanding provided the perfect roadmap. Highly recommended for aspiring developers!",
    avatarId: "testimonial-2",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily White",
    course: "Graphic Design for Beginners",
    text: "The community and support are incredible. Whenever I had a question, an instructor or fellow student was there to help. The content is practical and easy to follow.",
    avatarId: "testimonial-3",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Loved by Learners Worldwide</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Don't just take our word for it. Here's what our students have to say.
            </p>
          </div>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const avatar = PlaceHolderImages.find((img) => img.id === testimonial.avatarId);
              return (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col justify-between">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex">
                            {Array(testimonial.rating).fill(0).map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <p className="text-lg font-normal">"{testimonial.text}"</p>
                        <div className="flex items-center gap-4 pt-4">
                          {avatar && (
                             <Avatar>
                                <AvatarImage src={avatar.imageUrl} alt={avatar.description} data-ai-hint={avatar.imageHint} />
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                             </Avatar>
                          )}
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.course}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
