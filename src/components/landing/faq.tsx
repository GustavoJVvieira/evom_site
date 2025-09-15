import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlusCircle } from "lucide-react";

const faqs = [
  {
    question: "O que é Evolanding?",
    answer: "Evolanding é uma plataforma completa para criadores de conteúdo e influenciadores digitais transformarem seus conhecimentos em cursos online e negócios de sucesso. Nós fornecemos as ferramentas para criar, vender e gerenciar tudo em um só lugar.",
  },
  {
    question: "Preciso de conhecimento técnico para usar a plataforma?",
    answer: "Não! A Evolanding foi projetada para ser intuitiva e fácil de usar. Você pode criar um curso com aparência profissional sem precisar escrever uma única linha de código. Nossa IA também ajuda com sugestões e otimizações.",
  },
  {
    question: "Quais são as taxas da plataforma?",
    answer: "Oferecemos um modelo de preços transparente e competitivo, com uma pequena porcentagem sobre as vendas. Não há taxas de assinatura mensais ou custos ocultos. Nosso sucesso está atrelado ao seu.",
  },
  {
    question: "Eu mantenho os direitos sobre meu conteúdo?",
    answer: "Sim, com certeza. Você mantém 100% da propriedade e dos direitos sobre todo o conteúdo que criar e publicar na Evolanding. A plataforma é apenas uma ferramenta para você construir seu império.",
  },
  {
    question: "Como recebo o pagamento pelas minhas vendas?",
    answer: "Configurar seus pagamentos é simples. Integramos com as principais plataformas de pagamento para garantir que você receba seus ganhos de forma rápida e segura, diretamente na sua conta bancária.",
  },
];


export function Faq() {
  return (
    <section id="faq" className="relative w-full py-20 md:py-32 overflow-hidden">
       <div className="absolute inset-0 z-0 opacity-20" style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
          animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }}/>
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Dúvidas?</div>
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Perguntas Frequentes</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Tudo o que você precisa saber para começar a criar hoje mesmo.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/50">
                <AccordionTrigger className="text-lg text-left hover:no-underline font-headline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
