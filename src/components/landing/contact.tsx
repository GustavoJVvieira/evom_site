import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative w-full py-20 md:py-32 bg-secondary/50 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20" style={{
        background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
        animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }} />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Fale Conosco</div>
          <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl mt-2">
            Entre em Contato
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Tem alguma dúvida ou sugestão? Adoraríamos ouvir de você. Preencha o formulário abaixo e nossa equipe entrará em contato.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-xl">
          <Card className="bg-background/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-6 w-6 text-primary" />
                Envie uma Mensagem
              </CardTitle>
              <CardDescription>
                Responderemos o mais rápido possível.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome</Label>
                    <Input id="name" placeholder="Seu nome" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="seu@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea id="message" placeholder="Sua mensagem..." rows={5} />
                </div>
                <Button type="submit" className="w-full">
                  <Send className="mr-2 h-4 w-4" />
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
