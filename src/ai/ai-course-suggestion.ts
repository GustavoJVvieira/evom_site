// This file holds the AI course suggestion flow for suggesting relevant courses to users.

'use server';

/**
 * @fileOverview AI-powered course suggestion flow.
 *
 * - suggestCourses - A function that suggests courses based on user interests and goals.
 * - SuggestCoursesInput - The input type for the suggestCourses function.
 * - SuggestCoursesOutput - The return type for the suggestCourses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const SuggestCoursesInputSchema = z.object({
  history: z.array(MessageSchema),
  message: z.string().describe('A mensagem mais recente do usuário.'),
});
export type SuggestCoursesInput = z.infer<typeof SuggestCoursesInputSchema>;

const SuggestCoursesOutputSchema = z.object({
  response: z.string().describe('A resposta do assistente de IA.'),
});
export type SuggestCoursesOutput = z.infer<typeof SuggestCoursesOutputSchema>;

export async function suggestCourses(input: SuggestCoursesInput): Promise<SuggestCoursesOutput> {
  return suggestCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCoursesPrompt',
  input: {schema: SuggestCoursesInputSchema},
  output: {schema: SuggestCoursesOutputSchema},
  prompt: `Você é um especialista em criação de cursos online para a plataforma Evolanding. Sua tarefa é ajudar criadores de conteúdo a dar o primeiro passo no desenvolvimento de um novo curso, por meio de um chat. Responda sempre em português do Brasil.

Seu objetivo é extrair os interesses e objetivos do usuário para sugerir uma ideia de curso.

Histórico da conversa:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

Mensagem do usuário: {{{message}}}

Responda à mensagem do usuário de forma concisa e amigável, fazendo perguntas para entender melhor o que ele quer criar. Após 2 ou 3 trocas, você terá informações suficientes para dar uma sugestão.
`,
});

const suggestCoursesFlow = ai.defineFlow(
  {
    name: 'suggestCoursesFlow',
    inputSchema: SuggestCoursesInputSchema,
    outputSchema: SuggestCoursesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {response: output!.response};
  }
);
