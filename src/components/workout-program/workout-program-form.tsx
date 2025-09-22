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
      Antrenman Programı Oluştur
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
          title: 'Başarılı!',
          description: state.message,
        });
        formRef.current?.reset();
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
        <div className="space-y-3">
          <Label>Fitness Seviyesi</Label>
          <RadioGroup name="fitnessLevel" defaultValue="beginner" className="flex gap-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="beginner" id="beginner" />
              <Label htmlFor="beginner">Başlangıç</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="intermediate" id="intermediate" />
              <Label htmlFor="intermediate">Orta</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="advanced" id="advanced" />
              <Label htmlFor="advanced">İleri</Label>
            </div>
          </RadioGroup>
        </div>
        <div className="space-y-2">
          <Label htmlFor="goals">Ana Fitness Hedefleri</Label>
          <Textarea
            id="goals"
            name="goals"
            placeholder="ör. Güç artışı, kardiyovasküler sağlığı iyileştirme, genel zindelik"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="equipment">Mevcut Ekipmanlar</Label>
          <Textarea
            id="equipment"
            name="equipment"
            placeholder="ör. Dambıl, direnç bantları, koşu bandı, yoga matı"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="progress">Son İlerleme (İsteğe Bağlı)</Label>
          <Textarea
            id="progress"
            name="progress"
            placeholder="ör. 'Bench presste 2.5 kg daha ağır kaldırdım', '5K'yı 30 dakikanın altında koştum'"
          />
        </div>
        <SubmitButton />
      </form>
      
      {state.success && state.data?.workoutProgram && (
        <Card className="mt-6 animate-in fade-in">
          <CardHeader>
            <CardTitle>Kişiselleştirilmiş Antrenman Programınız</CardTitle>
            <CardDescription>İşte yapay zeka kişisel antrenörümüzden gelen program.</CardDescription>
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
