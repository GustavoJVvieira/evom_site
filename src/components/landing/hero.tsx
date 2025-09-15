import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PlayCircle, Zap } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 bg-grid-slate-900 [mask-image:linear-gradient(to_bottom,white,transparent,transparent)]"></div>
      <div className="container relative z-10 px-4 md:px-6 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            A Plataforma Definitiva para Criadores
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-6xl xl:text-7xl/none">
            Transforme seu conhecimento em um negócio de sucesso.
          </h1>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
            Crie, venda e gerencie seus próprios cursos online de forma simples e profissional. Construa seu império digital na Evolanding.
          </p>
          <div className="flex flex-col gap-4 min-[400px]:flex-row justify-center">
            <Button size="lg" className="group">
              Comece a Criar Agora <Zap className="ml-2 h-5 w-5 transition-transform group-hover:rotate-12" />
            </Button>
            <Button variant="outline" size="lg">
              Veja como Funciona
            </Button>
          </div>
        </div>
        {heroImage && (
          <div className="relative mt-16 max-w-5xl mx-auto">
             <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={1200}
              height={675}
              className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full border shadow-2xl shadow-primary/20"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
}
