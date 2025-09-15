"use client";

import { useState, useRef, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, WandSparkles, Send, Bot, User, ArrowRight } from 'lucide-react';
import { suggestCourses, SuggestCoursesInput } from '@/ai/ai-course-suggestion';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const formSchema = z.object({
  niche: z.string().min(3, "Descreva seu nicho em pelo menos 3 caracteres."),
  goal: z.string().min(10, "Descreva seu objetivo em pelo menos 10 caracteres."),
  followers: z.string().min(1, "Selecione uma faixa de seguidores."),
});

type FormData = z.infer<typeof formSchema>;

type Message = {
  role: 'user' | 'model';
  content: string;
};

export function AICourseSuggestion() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [userMessageCount, setUserMessageCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      niche: "",
      goal: "",
    },
  });

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const onFormSubmit: SubmitHandler<FormData> = (data) => {
    const firstModelMessage = `Ótimo! Entendi que seu nicho é "${data.niche}" e você tem ${data.followers} seguidores. Seu objetivo é "${data.goal}". Para começar, me diga qual é a maior dificuldade que sua audiência enfrenta hoje?`;
    setMessages([{ role: 'model', content: firstModelMessage }]);
    setFormSubmitted(true);
  };
  
  const handleChatSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userInput.trim() || userMessageCount >= 3) return;

    const newUserMessage: Message = { role: 'user', content: userInput };
    const newMessages = [...messages, newUserMessage];
    setMessages(newMessages);
    setUserInput('');
    setLoading(true);

    const nextUserMessageCount = userMessageCount + 1;
    setUserMessageCount(nextUserMessageCount);

    if (nextUserMessageCount < 3) {
      try {
        const input: SuggestCoursesInput = {
          history: messages,
          message: userInput,
        };
        const response = await suggestCourses(input);
        setMessages(prev => [...prev, { role: 'model', content: response.response }]);
      } catch (error) {
        console.error("Error fetching course suggestions:", error);
        setMessages(prev => [...prev, { role: 'model', content: "Desculpe, não foi possível obter sugestões no momento." }]);
      } finally {
        setLoading(false);
      }
    } else {
        setMessages(prev => [...prev, { role: 'model', content: "Ótimo começo! Com base no que conversamos, já temos material para o próximo passo." }]);
        setLoading(false);
        setTimeout(() => setShowPopup(true), 1500);
    }
  };

  return (
    <>
      <section id="ai-suggester" className="relative w-full py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20" style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
          animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }}/>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Nossa IA</div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Comece a criar seu curso agora.
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Preencha o formulário e converse com nossa IA para refinar sua ideia. Em poucos minutos, você terá um ponto de partida sólido para seu próximo curso de sucesso.
              </p>
            </div>
            <Card className="bg-secondary/50 flex flex-col">
              <CardHeader>
                <WandSparkles className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="font-headline text-2xl">Assistente de Criação de Cursos</CardTitle>
                <CardDescription>
                  {formSubmitted ? "Responda às perguntas para desenvolver sua ideia." : "Primeiro, vamos entender seu perfil."}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                {!formSubmitted ? (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="niche"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Qual é o seu nicho?</FormLabel>
                            <FormControl>
                              <Input placeholder="Ex: Finanças, Fitness, Culinária..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="goal"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Qual seu objetivo com o curso?</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Ex: Gerar renda extra, construir autoridade..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="followers"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Número de seguidores</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione um alcance" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="menos de 1.000">Menos de 1.000</SelectItem>
                                <SelectItem value="entre 1.000 e 10.000">1.000 - 10.000</SelectItem>
                                <SelectItem value="entre 10.000 e 50.000">10.000 - 50.000</SelectItem>
                                <SelectItem value="entre 50.000 e 100.000">50.000 - 100.000</SelectItem>
                                <SelectItem value="mais de 100.000">Mais de 100.000</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full">
                        Começar Chat com IA <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </Form>
                ) : (
                  <>
                    <div ref={chatContainerRef} className="space-y-6 overflow-y-auto pr-2 max-h-[300px] mb-4">
                      {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          {msg.role === 'model' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                          <div className={`max-w-[85%] rounded-lg px-4 py-3 text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-background'}`}>
                            <p>{msg.content}</p>
                          </div>
                           {msg.role === 'user' && <User className="h-6 w-6 text-muted-foreground flex-shrink-0" />}
                        </div>
                      ))}
                      {loading && (
                        <div className="flex justify-start">
                            <div className="max-w-[80%] rounded-lg px-4 py-2 bg-background flex items-center">
                                <Loader2 className="w-5 h-5 animate-spin"/>
                            </div>
                        </div>
                      )}
                    </div>
                    <form onSubmit={handleChatSubmit} className="flex gap-2">
                      <Input 
                        placeholder={userMessageCount >= 3 ? "Vamos continuar com um especialista." : "Digite sua mensagem..."}
                        value={userInput} 
                        onChange={(e) => setUserInput(e.target.value)}
                        disabled={loading || userMessageCount >= 3}
                      />
                      <Button type="submit" size="icon" disabled={loading || userMessageCount >= 3}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </form>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <AlertDialog open={showPopup} onOpenChange={setShowPopup}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Vamos continuar com um especialista?</AlertDialogTitle>
            <AlertDialogDescription>
              Você deu um ótimo primeiro passo! Um de nossos especialistas pode te ajudar a estruturar os módulos, definir o preço e preparar o lançamento do seu curso.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowPopup(false)}>Continuar com Especialista</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

    