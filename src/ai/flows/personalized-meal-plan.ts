'use server';

/**
 * @fileOverview AI-powered personalized meal plan generator.
 *
 * - generateMealPlan - A function that generates a meal plan based on user input.
 * - MealPlanInput - The input type for the generateMealPlan function.
 * - MealPlanOutput - The return type for the generateMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MealPlanInputSchema = z.object({
  fitnessGoals: z
    .string()
    .describe('The fitness goals of the user (e.g., weight loss, muscle gain).'),
  dietaryNeeds: z
    .string()
    .describe(
      'The dietary needs and restrictions of the user (e.g., vegetarian, gluten-free, allergies).'
    ),
  proteinRatio: z
    .number()
    .describe('The desired protein ratio in the meal plan (e.g., 0.3 for 30%).'),
  fiberRatio: z
    .number()
    .describe('The desired fiber ratio in the meal plan (e.g., 0.1 for 10%).'),
  calorieIntake: z
    .number()
    .describe('The desired calorie intake for the meal plan.'),
});
export type MealPlanInput = z.infer<typeof MealPlanInputSchema>;

const MealPlanOutputSchema = z.object({
  mealPlan: z.string().describe('The generated personalized meal plan.'),
});
export type MealPlanOutput = z.infer<typeof MealPlanOutputSchema>;

export async function generateMealPlan(input: MealPlanInput): Promise<MealPlanOutput> {
  return mealPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mealPlanPrompt',
  input: {schema: MealPlanInputSchema},
  output: {schema: MealPlanOutputSchema},
  prompt: `You are a personal nutritionist who creates personalized meal plans based on user input.

  Create a meal plan for a user with the following fitness goals: {{{fitnessGoals}}}.
  The user has the following dietary needs and restrictions: {{{dietaryNeeds}}}.
  The meal plan should have a protein ratio of {{{proteinRatio}}} and a fiber ratio of {{{fiberRatio}}}.
  The meal plan should have a calorie intake of {{{calorieIntake}}}.

  Return the meal plan as a string.
  `,
});

const mealPlanFlow = ai.defineFlow(
  {
    name: 'mealPlanFlow',
    inputSchema: MealPlanInputSchema,
    outputSchema: MealPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
