"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { generateMealPlanAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useState, useRef } from 'react';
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
      Yemek Planı Oluştur
    </Button>
  );
}

export function MealPlanForm() {
  const [state, formAction] = useFormState(generateMealPlanAction, initialState);
  const [protein, setProtein] = useState(30);
  const [fiber, setFiber] = useState(15);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'Başarılı!',
          description: state.message,
        });
        formRef.current?.reset();
        setProtein(30);
        setFiber(15);
      } else {
        toast({
          title: 'Hata',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);

  return (
    <div className="space-y-6">
      <form ref={formRef} action={formAction} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="fitnessGoals">Fitness Hedefleri</Label>
          <Textarea
            id="fitnessGoals"
            name="fitnessGoals"
            placeholder="ör. 5 kilo ver, yağsız kas kütlesi oluştur"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dietaryNeeds">Diyet İhtiyaçları ve Kısıtlamalar</Label>
          <Textarea
            id="dietaryNeeds"
            name="dietaryNeeds"
            placeholder="ör. Vejetaryen, glutensiz, fındığa alerjim var"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="calorieIntake">Günlük Kalori Alımı (kcal)</Label>
          <Input
            id="calorieIntake"
            name="calorieIntake"
            type="number"
            placeholder="ör. 2000"
            defaultValue="2000"
            required
          />
        </div>
        <div className="space-y-4">
          <Label>Protein Oranı: %{protein}</Label>
          <Slider
            name="proteinRatio"
            defaultValue={[30]}
            max={100}
            step={1}
            onValueChange={(value) => setProtein(value[0])}
            value={[protein]}
          />
          <input type="hidden" name="proteinRatio" value={protein / 100} />
        </div>
        <div className="space-y-4">
          <Label>Lif Oranı: %{fiber}</Label>
          <Slider
            name="fiberRatio"
            defaultValue={[15]}
            max={100}
            step={1}
            onValueChange={(value) => setFiber(value[0])}
            value={[fiber]}
          />
          <input type="hidden" name="fiberRatio" value={fiber / 100} />
        </div>
        <SubmitButton />
      </form>

      {state.success && state.data?.mealPlan && (
        <Card className="mt-6 animate-in fade-in">
          <CardHeader>
            <CardTitle>Kişiselleştirilmiş Yemek Planınız</CardTitle>
            <CardDescription>İşte yapay zeka beslenme uzmanımız tarafından oluşturulan plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap">
              {state.data.mealPlan}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
