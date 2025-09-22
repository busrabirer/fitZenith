import { WorkoutProgramForm } from '@/components/workout-program/workout-program-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Dumbbell } from 'lucide-react';

export default function WorkoutProgramPage() {
  const pageImage = placeholderImages.find(p => p.id === "workout-page")!;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <div className="flex items-center gap-4 mb-4">
            <Dumbbell className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold font-headline">AI Customized Workout</h1>
          </div>
          <p className="text-lg text-muted-foreground mb-6">
            Unleash your potential with a workout program that evolves with you. Our AI personal trainer designs effective routines based on your fitness level, goals, and available equipment, ensuring you always stay challenged.
          </p>
          <Image
            src={pageImage.imageUrl}
            alt={pageImage.description}
            width={800}
            height={600}
            className="rounded-lg object-cover aspect-video"
            data-ai-hint={pageImage.imageHint}
          />
        </div>
        <div className="lg:w-1/2">
          <Card>
            <CardHeader>
              <CardTitle>Create Your Workout Program</CardTitle>
              <CardDescription>Fill in your details to get a tailored plan.</CardDescription>
            </CardHeader>
            <CardContent>
              <WorkoutProgramForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
