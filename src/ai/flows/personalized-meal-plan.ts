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
    .describe('Kullanıcının fitness hedefleri (örn. kilo kaybı, kas kazanımı).'),
  dietaryNeeds: z
    .string()
    .describe(
      'Kullanıcının diyet ihtiyaçları ve kısıtlamaları (örn. vejetaryen, glutensiz, alerjiler).'
    ),
  proteinRatio: z
    .number()
    .describe('Yemek planındaki istenen protein oranı (örn. %30 için 0.3).'),
  fiberRatio: z
    .number()
    .describe('Yemek planındaki istenen lif oranı (örn. %10 için 0.1).'),
  calorieIntake: z
    .number()
    .describe('Yemek planı için istenen kalori alımı.'),
});
export type MealPlanInput = z.infer<typeof MealPlanInputSchema>;

const MealPlanOutputSchema = z.object({
  mealPlan: z.string().describe('Oluşturulan kişiselleştirilmiş yemek planı.'),
});
export type MealPlanOutput = z.infer<typeof MealPlanOutputSchema>;

export async function generateMealPlan(input: MealPlanInput): Promise<MealPlanOutput> {
  return mealPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mealPlanPrompt',
  input: {schema: MealPlanInputSchema},
  output: {schema: MealPlanOutputSchema},
  prompt: `Kullanıcı girdilerine dayanarak kişiselleştirilmiş yemek planları oluşturan bir kişisel beslenme uzmanısınız.

  Aşağıdaki fitness hedeflerine sahip bir kullanıcı için bir yemek planı oluşturun: {{{fitnessGoals}}}.
  Kullanıcının aşağıdaki diyet ihtiyaçları ve kısıtlamaları vardır: {{{dietaryNeeds}}}.
  Yemek planı {{{proteinRatio}}} protein oranına ve {{{fiberRatio}}} lif oranına sahip olmalıdır.
  Yemek planı {{{calorieIntake}}} kalori alımına sahip olmalıdır.

  Yemek planını bir dize olarak döndürün.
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
