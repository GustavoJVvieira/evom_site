import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O que é Evolanding?",
    answer: "Evolanding é uma plataforma de aprendizado online que oferece uma ampla gama de cursos ministrados por especialistas do setor. Nossa missão é tornar a educação de alta qualidade acessível a todos, em qualquer lugar.",
  },
  {
    question: "Existem pré-requisitos para os cursos?",
    answer: "A maioria dos nossos cursos de nível iniciante não tem pré-requisitos. Para cursos mais avançados, o conhecimento prévio necessário será listado na página de descrição do curso. Nossa ferramenta de Sugestão de Curso por IA também pode ajudá-lo a encontrar o ponto de partida certo.",
  },
  {
    question: "Posso obter um reembolso se não estiver satisfeito?",
    answer: "Sim, oferecemos uma garantia de devolução do dinheiro em 30 dias para todos os nossos cursos. Se você não estiver satisfeito por qualquer motivo, pode solicitar um reembolso total no prazo de 30 dias após a compra.",
  },
  {
    question: "Recebo um certificado após a conclusão?",
    answer: "Sim, após a conclusão bem-sucedida de qualquer curso, você receberá um certificado verificável que pode compartilhar em seu currículo, perfil do LinkedIn ou com seu empregador.",
  },
  {
    question: "Por quanto tempo tenho acesso aos cursos?",
    answer: "Depois de comprar um curso, você obtém acesso vitalício a ele. Você pode aprender no seu próprio ritmo e revisitar o material sempre que quiser.",
  },
];


export function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Perguntas Frequentes</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Tem perguntas? Nós temos as respostas.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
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
