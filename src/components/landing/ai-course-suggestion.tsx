"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, WandSparkles } from 'lucide-react';
import { suggestCourses, SuggestCoursesInput } from '@/ai/ai-course-suggestion';

export function AICourseSuggestion() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string[] | null>(null);
  const [interests, setInterests] = useState('');
  const [goal, setGoal] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResult(null);

    const input: SuggestCoursesInput = {
      interests: interests,
      professionalGoals: goal,
    };

    try {
      const response = await suggestCourses(input);
      setResult(response.suggestedCourses);
    } catch (error) {
      console.error("Error fetching course suggestions:", error);
      setResult(["Desculpe, não foi possível obter sugestões no momento."]);
    } finally {
      setLoading(false);
    }
  };

  return (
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
              Sem ideias para o seu próximo curso?
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Deixe nossa IA analisar seus interesses e objetivos para sugerir temas de cursos com alto potencial de engajamento e monetização.
            </p>
          </div>
          <Card className="bg-secondary/50">
            <CardHeader>
              <WandSparkles className="w-8 h-8 text-primary mb-2" />
              <CardTitle className="font-headline text-2xl">Gerador de Ideias de Curso</CardTitle>
              <CardDescription>
                Preencha os campos abaixo para obter sugestões personalizadas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="interests">Seus nichos de interesse</Label>
                  <Input id="interests" placeholder="ex: finanças, lifestyle, games" value={interests} onChange={(e) => setInterests(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal">Qual seu objetivo como criador?</Label>
                  <Select onValueChange={setGoal} value={goal}>
                    <SelectTrigger id="goal">
                      <SelectValue placeholder="Selecione um objetivo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="expandir-audiencia">Expandir minha audiência</SelectItem>
                      <SelectItem value="monetizar-conhecimento">Monetizar meu conhecimento</SelectItem>
                      <SelectItem value="criar-comunidade">Criar uma comunidade engajada</SelectItem>
                      <SelectItem value="explorar-novo-nicho">Explorar um novo nicho</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <WandSparkles className="mr-2 h-4 w-4" />
                      Obter Sugestões de Curso
                    </>
                  )}
                </Button>
              </form>
              <div className="mt-6 min-h-[120px] rounded-lg border border-dashed border-border p-4 flex items-center justify-center">
                {loading && <Loader2 className="h-12 w-12 animate-spin text-primary" />}
                {result && (
                  <div className="text-left space-y-2 w-full">
                    <h3 className="font-semibold text-center text-primary">Nossas Recomendações:</h3>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      {result.map((course, index) => <li key={index}>{course}</li>)}
                    </ul>
                  </div>
                )}
                {!loading && !result && (
                  <div className="text-center text-muted-foreground">
                    <p>Suas sugestões de cursos personalizadas aparecerão aqui.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}