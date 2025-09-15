import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import Link from 'next/link';

export function Hero() {

  return (
    <section className="w-full">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20" style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
          animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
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
              Crie, venda e gerencie seus próprios cursos online de forma simples e profissional. Construa seu império digital na Evom.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row justify-center">
              <Button size="lg" className="group" asChild>
                <Link href="#contact">Comece a Criar Agora <Zap className="ml-2 h-5 w-5 transition-transform group-hover:rotate-12" /></Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#mission">Veja como Funciona</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
