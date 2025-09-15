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

const SuggestCoursesInputSchema = z.object({
  interests: z
    .string()
    .describe('The users interests, comma separated, like: AI, Cooking, Math'),
  professionalGoals: z
    .string()
    .describe('The users professional goals, comma separated, like: Become a software engineer, Start a business'),
});
export type SuggestCoursesInput = z.infer<typeof SuggestCoursesInputSchema>;

const SuggestCoursesOutputSchema = z.object({
  title: z.string().describe('Um título de curso atraente e direto ao ponto.'),
  description: z.string().describe('Uma breve descrição do curso, destacando o público-alvo e o que eles aprenderão.'),
  nextStep: z.string().describe('A chamada para a próxima ação, que será sempre "Para estruturar os módulos e o conteúdo detalhado, o próximo passo é conversar com um de nossos especialistas EvoM."'),
});
export type SuggestCoursesOutput = z.infer<typeof SuggestCoursesOutputSchema>;

export async function suggestCourses(input: SuggestCoursesInput): Promise<SuggestCoursesOutput> {
  return suggestCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCoursesPrompt',
  input: {schema: SuggestCoursesInputSchema},
  output: {schema: SuggestCoursesOutputSchema},
  prompt: `Você é um especialista em criação de cursos online para a plataforma Evolanding. Sua tarefa é ajudar criadores de conteúdo a dar o primeiro passo no desenvolvimento de um novo curso. Responda sempre em português do Brasil.

Com base nos interesses e objetivos do usuário, você irá gerar uma ideia inicial para um curso, incluindo um título e uma breve descrição.

Após fornecer a ideia, você SEMPRE deve instruir o usuário a falar com um especialista da EvoM para continuar o desenvolvimento.

Interesses do usuário: {{{interests}}}
Objetivos profissionais do usuário: {{{professionalGoals}}}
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
    return output!;
  }
);
