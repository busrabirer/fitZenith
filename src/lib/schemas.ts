import { z } from 'zod';

export const mealPlanSchema = z.object({
  fitnessGoals: z.string().min(3, 'Fitness hedefleri en az 3 karakter olmalıdır.'),
  dietaryNeeds: z.string().min(3, 'Diyet ihtiyaçları en az 3 karakter olmalıdır.'),
  proteinRatio: z.coerce.number().min(0).max(1),
  fiberRatio: z.coerce.number().min(0).max(1),
  calorieIntake: z.coerce.number().min(1000, 'Kalori alımı en az 1000 olmalıdır.').max(10000, 'Kalori alımı 10000\'i geçemez.'),
});

export const workoutProgramSchema = z.object({
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  goals: z.string().min(3, 'Hedefler en az 3 karakter olmalıdır.'),
  progress: z.string().optional(),
  equipment: z.string().min(3, 'Lütfen mevcut ekipmanları listeleyin.'),
});
