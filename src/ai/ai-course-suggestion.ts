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
  suggestedCourses: z
    .array(z.string())
    .describe('An array of suggested course titles based on the users interests and professional goals.'),
});
export type SuggestCoursesOutput = z.infer<typeof SuggestCoursesOutputSchema>;

export async function suggestCourses(input: SuggestCoursesInput): Promise<SuggestCoursesOutput> {
  return suggestCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCoursesPrompt',
  input: {schema: SuggestCoursesInputSchema},
  output: {schema: SuggestCoursesOutputSchema},
  prompt: `You are an AI course suggestion tool.  You will suggest courses to the user based on their interests and professional goals. Do not suggest more than 5 courses.

Interests: {{{interests}}}
Professional Goals: {{{professionalGoals}}}

Courses:`,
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
