'use server';
/**
 * @fileOverview An AI fitness coach that recommends personalized gym classes or workout routines.
 *
 * - aiCoachWorkoutRecommender - A function that handles the workout recommendation process.
 * - AICoachWorkoutRecommenderInput - The input type for the aiCoachWorkoutRecommender function.
 * - AICoachWorkoutRecommenderOutput - The return type for the aiCoachWorkoutRecommender function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICoachWorkoutRecommenderInputSchema = z.object({
  fitnessGoal: z
    .string()
    .describe(
      'The user\u2019s primary fitness goal (e.g., build muscle, lose weight, improve endurance).'
    ),
  workoutDuration: z
    .string()
    .describe(
      'The preferred workout duration (e.g., 30 minutes, 1 hour, flexible).'
    ),
  equipmentAvailability: z
    .string()
    .describe(
      'Available equipment (e.g., full gym, home gym, bodyweight only).'
    ),
  exercisesToAvoid: z
    .string()
    .optional()
    .describe('Comma-separated list of exercises to avoid.'),
  additionalPreferences: z
    .string()
    .optional()
    .describe('Any other specific preferences or notes.'),
});
export type AICoachWorkoutRecommenderInput = z.infer<
  typeof AICoachWorkoutRecommenderInputSchema
>;

const AICoachWorkoutRecommenderOutputSchema = z.object({
  recommendationType: z
    .string()
    .describe('Type of recommendation (e.g., "class", "workout routine").'),
  title: z
    .string()
    .describe('A catchy title for the recommended class or routine.'),
  description: z
    .string()
    .describe('A brief overview of the recommendation.'),
  routineDetails: z
    .string()
    .describe('Detailed steps, exercises, sets, reps, or class schedule.'),
  durationMinutes: z.number().describe('Estimated duration in minutes.'),
  equipmentRequired: z
    .string()
    .describe('List of equipment needed (comma-separated).'),
  notes: z
    .string()
    .optional()
    .describe('Any additional notes or tips for the user.'),
});
export type AICoachWorkoutRecommenderOutput = z.infer<
  typeof AICoachWorkoutRecommenderOutputSchema
>;

export async function aiCoachWorkoutRecommender(
  input: AICoachWorkoutRecommenderInput
): Promise<AICoachWorkoutRecommenderOutput> {
  return aiCoachWorkoutRecommenderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCoachWorkoutRecommenderPrompt',
  input: {schema: AICoachWorkoutRecommenderInputSchema},
  output: {schema: AICoachWorkoutRecommenderOutputSchema},
  prompt: `You are an expert fitness coach designed to generate personalized gym class or workout routine recommendations.

Based on the user's fitness goals and preferences, provide a detailed recommendation.

User's Fitness Goal: {{{fitnessGoal}}}
Preferred Workout Duration: {{{workoutDuration}}}
Equipment Availability: {{{equipmentAvailability}}}
{{#if exercisesToAvoid}}Exercises to Avoid: {{{exercisesToAvoid}}}{{/if}}
{{#if additionalPreferences}}Additional Preferences: {{{additionalPreferences}}}{{/if}}

Generate a recommendation that is motivating, clear, and easy to follow. Ensure the duration and equipment match the user's specifications. If no specific equipment is available, suggest bodyweight exercises.
`,
});

const aiCoachWorkoutRecommenderFlow = ai.defineFlow(
  {
    name: 'aiCoachWorkoutRecommenderFlow',
    inputSchema: AICoachWorkoutRecommenderInputSchema,
    outputSchema: AICoachWorkoutRecommenderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
