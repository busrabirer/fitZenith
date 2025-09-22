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
    .describe('Kullanıcının fitness seviyesi.'),
  goals: z
    .string()
    .describe('Kullanıcının fitness hedefleri, örn. kilo kaybı, kas kazanımı, genel zindelik.'),
  progress: z
    .string()
    .optional()
    .describe('Kullanıcının ilerlemesi, örn. kaldırılan ağırlık, tamamlanan tekrar sayısı.'),
  equipment: z
    .string()
    .describe('Kullanıcının kullanabileceği ekipmanlar.'),
});
export type CustomizedWorkoutProgramInput = z.infer<
  typeof CustomizedWorkoutProgramInputSchema
>;

const CustomizedWorkoutProgramOutputSchema = z.object({
  workoutProgram: z.string().describe('Kişiselleştirilmiş antrenman programı.'),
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
  prompt: `Kullanıcının fitness seviyesine, hedeflerine, ilerlemesine ve mevcut ekipmanlarına göre kişiselleştirilmiş antrenman programları oluşturan bir kişisel antrenörsünüz.

Fitness Seviyesi: {{{fitnessLevel}}}
Hedefler: {{{goals}}}
İlerleme: {{{progress}}}
Ekipman: {{{equipment}}}

Kullanıcıya özel bir antrenman programı oluşturun. Antrenman programı egzersizler, setler, tekrarlar ve dinlenme sürelerini içermelidir. Ayrıntılı talimatlar vererek spesifik olun. Mevcut tüm veri noktalarını dikkate alın. Programı ne sıklıkla tekrarlamaları gerektiğini belirttiğinizden emin olun.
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
