'use server';

import { z } from 'zod';
import {
  generateMealPlan,
  MealPlanInput,
} from '@/ai/flows/personalized-meal-plan';
import {
  customizedWorkoutProgram,
  CustomizedWorkoutProgramInput,
} from '@/ai/flows/customized-workout-program';
import { mealPlanSchema, workoutProgramSchema } from '@/lib/schemas';

type FormState = {
  success: boolean;
  message: string;
  data?: any;
};

export async function generateMealPlanAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = mealPlanSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Invalid form data. Please check your inputs.',
    };
  }
  
  try {
    const mealPlan = await generateMealPlan(validatedFields.data as MealPlanInput);
    return {
      success: true,
      message: 'Meal plan generated successfully.',
      data: mealPlan,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: 'Failed to generate meal plan. Please try again.',
    };
  }
}

export async function customizedWorkoutProgramAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = workoutProgramSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Invalid form data. Please check your inputs.',
    };
  }

  try {
    const workoutProgram = await customizedWorkoutProgram(
      validatedFields.data as CustomizedWorkoutProgramInput
    );
    return {
      success: true,
      message: 'Workout program generated successfully.',
      data: workoutProgram,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: 'Failed to generate workout program. Please try again.',
    };
  }
}
