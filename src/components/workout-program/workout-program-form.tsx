"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { customizedWorkoutProgramAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const initialState = {
  success: false,
  message: '',
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Create Workout Program
    </Button>
  );
}

export function WorkoutProgramForm() {
  const [state, formAction] = useFormState(customizedWorkoutProgramAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'Success!',
          description: state.message,
        });
        formRef.current?.reset();
      } else {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);

  return (
    <div className="space-y-6">
      <form ref={formRef} action={formAction} className="space-y-6">
        <div className="space-y-3">
          <Label>Fitness Level</Label>
          <RadioGroup name="fitnessLevel" defaultValue="beginner" className="flex gap-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="beginner" id="beginner" />
              <Label htmlFor="beginner">Beginner</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="intermediate" id="intermediate" />
              <Label htmlFor="intermediate">Intermediate</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="advanced" id="advanced" />
              <Label htmlFor="advanced">Advanced</Label>
            </div>
          </RadioGroup>
        </div>
        <div className="space-y-2">
          <Label htmlFor="goals">Primary Fitness Goals</Label>
          <Textarea
            id="goals"
            name="goals"
            placeholder="e.g., Increase strength, improve cardiovascular health, general fitness"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="equipment">Available Equipment</Label>
          <Textarea
            id="equipment"
            name="equipment"
            placeholder="e.g., Dumbbells, resistance bands, treadmill, yoga mat"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="progress">Recent Progress (Optional)</Label>
          <Textarea
            id="progress"
            name="progress"
            placeholder="e.g., 'Lifted 5 lbs heavier on bench press', 'Ran a 5k in under 30 minutes'"
          />
        </div>
        <SubmitButton />
      </form>
      
      {state.success && state.data?.workoutProgram && (
        <Card className="mt-6 animate-in fade-in">
          <CardHeader>
            <CardTitle>Your Customized Workout Program</CardTitle>
            <CardDescription>Here is the program from our AI personal trainer.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap">
              {state.data.workoutProgram}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
