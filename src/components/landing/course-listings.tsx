import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Users, Handshake, Lightbulb, Zap } from 'lucide-react';

const mission = {
  title: 'Nossa Missão',
  description: 'Empoderar criadores de conteúdo, transformando seus conhecimentos e paixões em negócios digitais de sucesso. Fornecemos as ferramentas, a tecnologia e o suporte para que você possa focar no que faz de melhor: criar.',
  icon: Target,
};

const values = [
  {
    title: 'Inovação Contínua',
    description: 'Nossa IA aprimora a qualidade dos seus vídeos e gera e-books automaticamente, garantindo que sua plataforma de ensino esteja sempre à frente.',
    icon: Lightbulb,
  },
  {
    title: 'Parceria Verdadeira',
    description: 'Seu sucesso é o nosso sucesso. Atuamos como parceiros, oferecendo suporte e insights para ajudar você a crescer.',
    icon: Handshake,
  },
  {
    title: 'Autonomia para o Criador',
    description: 'Você no controle. Oferecemos uma plataforma flexível onde sua marca, seu conteúdo e suas regras são a prioridade.',
    icon: Users,
  },
  {
    title: 'Simplicidade e Poder',
    description: 'Acreditamos que ferramentas poderosas não precisam ser complicadas. Nossa interface é intuitiva para que você crie sem barreiras.',
    icon: Zap,
  },
];

export function MissionAndValues() {
  return (
    <section id="mission" className="relative w-full py-20 md:py-32 bg-secondary/50 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20" style={{
        background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
        animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }} />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Nosso Propósito</div>
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Construído para Criadores, por Criadores</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Entendemos a jornada do criador de conteúdo. É por isso que construímos a Evom com uma base sólida de valores que refletem nosso compromisso com o seu crescimento.
            </p>
          </div>
        </div>

        <div className="mx-auto grid gap-8 py-12 lg:grid-cols-1">
            <Card className="bg-background/50 backdrop-blur-sm text-center">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <mission.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">{mission.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-lg max-w-3xl mx-auto text-muted-foreground">{mission.description}</p>
                </CardContent>
            </Card>
        </div>
        
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <Card key={value.title} className="bg-background/50 backdrop-blur-sm text-center flex flex-col transition-all hover:shadow-lg hover:-translate-y-1 hover:shadow-primary/20">
                <CardHeader className="items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl pt-2">{value.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
