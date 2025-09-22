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
      message: 'Geçersiz form verileri. Lütfen girdilerinizi kontrol edin.',
    };
  }
  
  try {
    const mealPlan = await generateMealPlan(validatedFields.data as MealPlanInput);
    return {
      success: true,
      message: 'Yemek planı başarıyla oluşturuldu.',
      data: mealPlan,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: 'Yemek planı oluşturulamadı. Lütfen tekrar deneyin.',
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
      message: 'Geçersiz form verileri. Lütfen girdilerinizi kontrol edin.',
    };
  }

  try {
    const workoutProgram = await customizedWorkoutProgram(
      validatedFields.data as CustomizedWorkoutProgramInput
    );
    return {
      success: true,
      message: 'Antrenman programı başarıyla oluşturuldu.',
      data: workoutProgram,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: 'Antrenman programı oluşturulamadı. Lütfen tekrar deneyin.',
    };
  }
}
