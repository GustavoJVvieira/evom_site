import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Linkedin, Twitter } from 'lucide-react';
import { Button } from '../ui/button';

const instructors = [
  {
    id: 1,
    name: 'Alex Johnson',
    title: 'Estrategista de Marketing',
    bio: 'Alex tem mais de 10 anos de experiência em marketing digital e ajudou várias empresas da Fortune 500 a escalar sua presença online.',
    imageId: 'instructor-1',
  },
  {
    id: 2,
    name: 'Maria Garcia',
    title: 'Engenheira de Software',
    bio: 'Maria é uma desenvolvedora full-stack com paixão por ensinar. Ela é especialista em frameworks JavaScript e construiu aplicativos usados por milhões.',
    imageId: 'instructor-2',
  },
  {
    id: 3,
    name: 'David Chen',
    title: 'Designer Principal',
    bio: "O trabalho de David combina arte com princípios de design centrados no usuário. Ele liderou equipes de design para grandes empresas de tecnologia e startups.",
    imageId: 'instructor-3',
  },
];

export function Instructors() {
  return (
    <section id="instructors" className="relative w-full py-20 md:py-32 overflow-hidden">
       <div className="absolute inset-0 z-0 opacity-20" style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
          animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }}/>
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-3">
             <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Nossos Criadores</div>
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Conheça os Especialistas</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Criadores que já estão transformando seu conhecimento em negócios de sucesso na nossa plataforma.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
          {instructors.map((instructor) => {
            const image = PlaceHolderImages.find((img) => img.id === instructor.imageId);
            return (
              <Card key={instructor.id} className="text-center overflow-hidden group border-transparent bg-secondary/50 transition-all hover:bg-secondary/80 hover:shadow-lg">
                <div className="relative h-64 bg-secondary">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold font-headline">{instructor.name}</h3>
                  <p className="text-primary font-medium">{instructor.title}</p>
                  <p className="text-muted-foreground mt-2 text-sm">{instructor.bio}</p>
                  <div className="mt-4 flex justify-center gap-2">
                    <Button variant="ghost" size="icon">
                        <Twitter className="h-5 w-5" />
                        <span className="sr-only">Twitter</span>
                    </Button>
                    <Button variant="ghost" size="icon">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                    </Button>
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
