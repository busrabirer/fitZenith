import { SubscriptionPlans } from '@/components/subscription/subscription-plans';
import { Crown } from 'lucide-react';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';

export default function SubscriptionPage() {
  const pageImage = placeholderImages.find(p => p.id === "subscription-page")!;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center">
        <div className="inline-flex items-center gap-4 mb-4">
          <Crown className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-bold font-headline">Tüm Potansiyelinizi Açığa Çıkarın</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
          Yolculuğunuza uygun bir plan seçin. Yapay zeka destekli yemek ve antrenman planlarına, gelişmiş ilerleme takibine ve zirveye ulaşmanız için premium desteğe sınırsız erişim elde edin.
        </p>
      </div>

      <div className="relative rounded-lg overflow-hidden max-w-5xl mx-auto mb-12">
        <Image
          src={pageImage.imageUrl}
          alt={pageImage.description}
          width={1200}
          height={600}
          className="rounded-lg object-cover aspect-video"
          data-ai-hint={pageImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
      </div>

      <SubscriptionPlans />
    </div>
  );
}
