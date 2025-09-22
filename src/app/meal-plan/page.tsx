import { MealPlanForm } from '@/components/meal-plan/meal-plan-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { UtensilsCrossed } from 'lucide-react';

export default function MealPlanPage() {
  const pageImage = placeholderImages.find(p => p.id === "meal-plan-page")!;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <div className="flex items-center gap-4 mb-4">
            <UtensilsCrossed className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold font-headline">Yapay Zeka Kişiselleştirilmiş Yemek Planı</h1>
          </div>
          <p className="text-lg text-muted-foreground mb-6">
            Vücudunuzu başarı için besleyin. Yapay zeka beslenme uzmanımız, benzersiz hedeflerinize, tercihlerinize ve diyet ihtiyaçlarınıza göre lezzetli ve etkili bir yemek planı hazırlayacaktır. Sadece formu doldurun ve gerisini bilime bırakın.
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
              <CardTitle>Yemek Planınızı Oluşturun</CardTitle>
              <CardDescription>Yeni bir plan oluşturmak için aşağıya bilgilerinizi girin.</CardDescription>
            </CardHeader>
            <CardContent>
              <MealPlanForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
