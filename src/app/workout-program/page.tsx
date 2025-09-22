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
            <h1 className="text-4xl font-bold font-headline">Yapay Zeka Özelleştirilmiş Antrenman</h1>
          </div>
          <p className="text-lg text-muted-foreground mb-6">
            Sizinle birlikte gelişen bir antrenman programıyla potansiyelinizi açığa çıkarın. Yapay zeka kişisel antrenörümüz, fitness seviyenize, hedeflerinize ve mevcut ekipmanlarınıza göre etkili rutinler tasarlar ve her zaman zorlanmanızı sağlar.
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
              <CardTitle>Antrenman Programınızı Oluşturun</CardTitle>
              <CardDescription>Size özel bir plan almak için bilgilerinizi doldurun.</CardDescription>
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
