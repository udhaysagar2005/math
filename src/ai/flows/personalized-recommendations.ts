'use server';

/**
 * @fileOverview Provides personalized recommendations based on user performance data.
 *
 * - generatePersonalizedRecommendations - A function that generates personalized recommendations.
 * - PersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  performanceData: z
    .string()
    .describe(
      'A string containing the user performance data, including areas of strength and weakness in math and logic. It can be in any format, such as JSON or plain text.'
    ),
  userGoals: z
    .string()
    .optional()
    .describe('Optional user goals or learning objectives.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A string containing personalized recommendations for the user, focusing on areas for improvement and resources to help them progress. It can be in any format, such as JSON or plain text.'
    ),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function generatePersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized learning recommendations.

Analyze the following user performance data and generate personalized recommendations for improvement.

Performance Data: {{{performanceData}}}

User Goals: {{#if userGoals}}{{{userGoals}}}{{else}}No specific goals provided.{{/if}}

Based on this data, what specific areas should the user focus on to improve their math skills and IQ? What resources or strategies would you recommend?

Please provide the recommendations in a clear and actionable format.
`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
