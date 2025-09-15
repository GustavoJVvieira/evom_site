import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Julia Fernandes",
    handle: "@julia.fit",
    course: "Comunidade Fit+",
    text: "Minha receita mais que dobrou em 3 meses! A Evom me deu as ferramentas para criar uma comunidade engajada e monetizar meu conteúdo de forma que eu nunca imaginei ser possível.",
    avatarId: "testimonial-1",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcos Andrade",
    handle: "@cripto.marcos",
    course: "Mestres do Bitcoin",
    text: "Eu tinha o conhecimento, mas não sabia como transformar em um produto. A plataforma simplificou tudo. Hoje, tenho uma comunidade fiel que paga para aprender comigo.",
    avatarId: "testimonial-2",
    rating: 5,
  },
  {
    id: 3,
    name: "Beatriz Costa",
    handle: "@bia.gourmet",
    course: "Segredos da Confeitaria",
    text: "O que mais me impressionou foi o engajamento. Meus seguidores viraram alunos e criamos um ambiente de troca incrível. O faturamento extra foi uma consequência natural.",
    avatarId: "testimonial-3",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative w-full py-20 md:py-32 bg-secondary/50 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20" style={{
        background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
        animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }}/>
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Depoimentos</div>
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Receita, Comunidade e Reconhecimento.</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Veja como influenciadores como você estão transformando seguidores em uma comunidade fiel e aumentando drasticamente seu faturamento com a Evom.
            </p>
          </div>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const avatar = PlaceHolderImages.find((img) => img.id === testimonial.avatarId);
              return (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2 h-full">
                    <Card className="h-full flex flex-col justify-between bg-background/50">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center gap-4">
                          {avatar && (
                             <Avatar className="h-12 w-12">
                                <AvatarImage src={avatar.imageUrl} alt={avatar.description} data-ai-hint={avatar.imageHint} />
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                             </Avatar>
                          )}
                          <div>
                            <p className="font-semibold font-headline">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.handle}</p>
                          </div>
                        </div>
                        <div className="flex">
                            {Array(testimonial.rating).fill(0).map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                            ))}
                        </div>
                        <p className="text-lg font-normal leading-relaxed">"{testimonial.text}"</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="ml-10" />
          <CarouselNext className="mr-10" />
        </Carousel>
      </div>
    </section>
  );
}