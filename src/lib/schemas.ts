import { z } from 'zod';

export const mealPlanSchema = z.object({
  fitnessGoals: z.string().min(3, 'Fitness goals must be at least 3 characters.'),
  dietaryNeeds: z.string().min(3, 'Dietary needs must be at least 3 characters.'),
  proteinRatio: z.coerce.number().min(0).max(1),
  fiberRatio: z.coerce.number().min(0).max(1),
  calorieIntake: z.coerce.number().min(1000, 'Calorie intake must be at least 1000.').max(10000, 'Calorie intake cannot exceed 10000.'),
});

export const workoutProgramSchema = z.object({
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  goals: z.string().min(3, 'Goals must be at least 3 characters.'),
  progress: z.string().optional(),
  equipment: z.string().min(3, 'Please list available equipment.'),
});
