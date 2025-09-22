import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, UtensilsCrossed, Dumbbell, LineChart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { placeholderImages } from '@/lib/placeholder-images';

export default function Home() {
  const dashboardImage = placeholderImages.find(p => p.id === "dashboard-hero")!;
  const mealImage = placeholderImages.find(p => p.id === "meal-card")!;
  const workoutImage = placeholderImages.find(p => p.id === "workout-card")!;
  const progressImage = placeholderImages.find(p => p.id === "progress-card")!;

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="relative rounded-lg overflow-hidden h-96">
        <Image
          src={dashboardImage.imageUrl}
          alt={dashboardImage.description}
          fill
          className="object-cover"
          data-ai-hint={dashboardImage.imageHint}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8">
          <h1 className="text-5xl font-bold tracking-tight text-white font-headline">Welcome to FitZenith</h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl">
            Your journey to peak fitness starts now. Access your personalized AI-powered plans and track your progress seamlessly.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col hover:border-primary transition-all duration-300">
          <CardHeader>
            <Image 
              src={mealImage.imageUrl}
              alt={mealImage.description}
              width={600}
              height={400}
              className="rounded-md object-cover aspect-[3/2]"
              data-ai-hint={mealImage.imageHint}
            />
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <UtensilsCrossed className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">AI Meal Plan</CardTitle>
            </div>
            <p className="text-muted-foreground flex-grow mb-6">
              Get a personalized meal plan crafted by AI to match your fitness goals and dietary needs.
            </p>
            <Button asChild className="mt-auto w-full">
              <Link href="/meal-plan">Generate Plan <ArrowRight className="ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col hover:border-primary transition-all duration-300">
          <CardHeader>
            <Image 
              src={workoutImage.imageUrl}
              alt={workoutImage.description}
              width={600}
              height={400}
              className="rounded-md object-cover aspect-[3/2]"
              data-ai-hint={workoutImage.imageHint}
            />
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <Dumbbell className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">AI Workout Program</CardTitle>
            </div>
            <p className="text-muted-foreground flex-grow mb-6">
              Receive a customized workout program that adapts to your progress and available equipment.
            </p>
            <Button asChild className="mt-auto w-full">
              <Link href="/workout-program">Create Program <ArrowRight className="ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col hover:border-primary transition-all duration-300">
          <CardHeader>
            <Image 
              src={progressImage.imageUrl}
              alt={progressImage.description}
              width={600}
              height={400}
              className="rounded-md object-cover aspect-[3/2]"
              data-ai-hint={progressImage.imageHint}
            />
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <LineChart className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">Progress Tracking</CardTitle>
            </div>
            <p className="text-muted-foreground flex-grow mb-6">
              Monitor your weight, workout performance, and celebrate your personal bests.
            </p>
            <Button asChild className="mt-auto w-full">
              <Link href="/progress">Track Progress <ArrowRight className="ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
