'use server';
/**
 * @fileOverview Workout program customization AI agent.
 *
 * - customizedWorkoutProgram - A function that handles the workout program customization process.
 * - CustomizedWorkoutProgramInput - The input type for the customizedWorkoutProgram function.
 * - CustomizedWorkoutProgramOutput - The return type for the customizedWorkoutProgram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizedWorkoutProgramInputSchema = z.object({
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The fitness level of the user.'),
  goals: z
    .string()
    .describe('The fitness goals of the user, e.g., weight loss, muscle gain, general fitness.'),
  progress: z
    .string()
    .optional()
    .describe('The progress of the user, e.g., weight lifted, reps completed.'),
  equipment: z
    .string()
    .describe('The equipment available to the user.'),
});
export type CustomizedWorkoutProgramInput = z.infer<
  typeof CustomizedWorkoutProgramInputSchema
>;

const CustomizedWorkoutProgramOutputSchema = z.object({
  workoutProgram: z.string().describe('The customized workout program.'),
});
export type CustomizedWorkoutProgramOutput = z.infer<
  typeof CustomizedWorkoutProgramOutputSchema
>;

export async function customizedWorkoutProgram(
  input: CustomizedWorkoutProgramInput
): Promise<CustomizedWorkoutProgramOutput> {
  return customizedWorkoutProgramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizedWorkoutProgramPrompt',
  input: {schema: CustomizedWorkoutProgramInputSchema},
  output: {schema: CustomizedWorkoutProgramOutputSchema},
  prompt: `You are a personal trainer who creates customized workout programs based on the user's fitness level, goals, progress, and available equipment.

Fitness Level: {{{fitnessLevel}}}
Goals: {{{goals}}}
Progress: {{{progress}}}
Equipment: {{{equipment}}}

Create a workout program tailored to the user. The workout program should include exercises, sets, reps, and rest times. Be specific, giving detailed instructions. Take all the available data points into consideration. Make sure to tell them how often to repeat the program.
`,
});

const customizedWorkoutProgramFlow = ai.defineFlow(
  {
    name: 'customizedWorkoutProgramFlow',
    inputSchema: CustomizedWorkoutProgramInputSchema,
    outputSchema: CustomizedWorkoutProgramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
