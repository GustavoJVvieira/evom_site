import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';

export function Hero() {

  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30" style={{
        background: 'linear-gradient(90deg, hsl(var(--primary) / 0.5), hsl(var(--primary) / 0.2), transparent)',
        backgroundSize: '200% 200%',
        animation: 'background-pan 10s ease-in-out infinite',
      }}/>
      <div className="container relative z-10 px-4 md:px-6 py-24 md:py-40">
        <div className="max-w-4xl mx-auto text-center space-y-6">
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
      </div>
    </section>
  );
}