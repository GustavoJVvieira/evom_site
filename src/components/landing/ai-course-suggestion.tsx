"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Wand2 } from 'lucide-react';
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
    <section id="ai-suggester" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="grid md:grid-cols-2">
            <div className="p-6 md:p-8">
              <CardHeader>
                <Wand2 className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="font-headline text-2xl md:text-3xl">Sem ideias para o seu próximo curso?</CardTitle>
                <CardDescription className="text-muted-foreground md:text-lg">
                  Deixe nossa IA sugerir temas com alto potencial de engajamento.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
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
                      'Obter Sugestões de Curso'
                    )}
                  </Button>
                </form>
              </CardContent>
            </div>
            <div className="flex items-center justify-center p-6 md:p-8 bg-card rounded-r-lg">
              {loading && <Loader2 className="h-12 w-12 animate-spin text-primary" />}
              {result && (
                <div className="text-left space-y-2 w-full">
                  <h3 className="font-semibold text-center">Nossas Recomendações:</h3>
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
          </div>
        </Card>
      </div>
    </section>
  );
}
