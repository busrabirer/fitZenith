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
          <h1 className="text-5xl font-bold tracking-tight text-white font-headline">FitZenith'e Hoş Geldiniz</h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl">
            Zirve kondisyonuna yolculuğunuz şimdi başlıyor. Kişiselleştirilmiş yapay zeka destekli planlarınıza erişin ve ilerlemenizi sorunsuz bir şekilde takip edin.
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
              <CardTitle className="font-headline">Yapay Zeka Yemek Planı</CardTitle>
            </div>
            <p className="text-muted-foreground flex-grow mb-6">
              Fitness hedeflerinize ve diyet ihtiyaçlarınıza uygun, yapay zeka tarafından hazırlanmış kişiselleştirilmiş bir yemek planı alın.
            </p>
            <Button asChild className="mt-auto w-full">
              <Link href="/meal-plan">Plan Oluştur <ArrowRight className="ml-2" /></Link>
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
              <CardTitle className="font-headline">Yapay Zeka Antrenman Programı</CardTitle>
            </div>
            <p className="text-muted-foreground flex-grow mb-6">
              İlerlemenize ve mevcut ekipmanlarınıza uyum sağlayan özelleştirilmiş bir antrenman programı alın.
            </p>
            <Button asChild className="mt-auto w-full">
              <Link href="/workout-program">Program Oluştur <ArrowRight className="ml-2" /></Link>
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
              <CardTitle className="font-headline">İlerleme Takibi</CardTitle>
            </div>
            <p className="text-muted-foreground flex-grow mb-6">
              Kilonuzu, antrenman performansınızı izleyin ve kişisel en iyilerinizi kutlayın.
            </p>
            <Button asChild className="mt-auto w-full">
              <Link href="/progress">İlerlemeyi Takip Et <ArrowRight className="ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
