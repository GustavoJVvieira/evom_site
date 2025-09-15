import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Clapperboard, PlayCircle } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

  return (
    <section className="relative w-full overflow-hidden py-20 md:py-32 lg:py-40">
      <div className="absolute inset-0 z-0 opacity-10">
        <Clapperboard className="absolute -left-16 -top-16 h-64 w-64 animate-pulse text-primary/50" />
        <PlayCircle className="absolute -right-20 bottom-0 h-80 w-80 animate-pulse text-accent/50 delay-1000" />
      </div>
      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_550px] lg:gap-12 xl:grid-cols-[1fr_650px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Transforme seu conhecimento em um negócio de sucesso.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                A plataforma definitiva para influenciadores e criadores de conteúdo. Crie, venda e gerencie seus próprios cursos online de forma simples e profissional.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" className="group">
                Comece a Criar Agora <PlayCircle className="ml-2 h-5 w-5 transition-transform group-hover:scale-110" />
              </Button>
              <Button variant="outline" size="lg">
                Veja como Funciona
              </Button>
            </div>
          </div>
          {heroImage && (
            <div className="relative group">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={650}
                height={450}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={heroImage.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold">Seu Estúdio Virtual</h3>
                <p className="text-sm">Produza conteúdo de alta qualidade.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
