import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Jane Doe",
    handle: "@janedoe",
    course: "Mestrado em Marketing Digital",
    text: "Esta plataforma é um divisor de águas. Os cursos são de primeira linha e os instrutores são especialistas do setor. Aprendi muito e já vejo um grande impacto na minha carreira.",
    avatarId: "testimonial-1",
    rating: 5,
  },
  {
    id: 2,
    name: "John Smith",
    handle: "@johnsmith",
    course: "Curso Completo de Desenvolvedor Web",
    text: "Eu passei de nenhum conhecimento de programação para construir meus próprios aplicativos da web. A Evolanding forneceu o roteiro perfeito. Altamente recomendado para aspirantes a desenvolvedores!",
    avatarId: "testimonial-2",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily White",
    handle: "@emilywhite",
    course: "Design Gráfico para Iniciantes",
    text: "A comunidade e o suporte são incríveis. Sempre que eu tinha uma pergunta, um instrutor ou colega estava lá para ajudar. O conteúdo é prático e fácil de seguir.",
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
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Amado por Criadores do Mundo Inteiro</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Não acredite apenas na nossa palavra. Veja o que os criadores de conteúdo têm a dizer.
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