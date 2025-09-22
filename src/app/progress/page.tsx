import { ProgressTracker } from '@/components/progress/progress-tracker';
import { LineChart } from 'lucide-react';

export default function ProgressPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex items-center gap-4 mb-4">
        <LineChart className="w-10 h-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">İlerlemenizi Takip Edin</h1>
      </div>
      <p className="text-lg text-muted-foreground mb-6 max-w-4xl">
        Sıkı çalışmanızı görselleştirin ve başarılarınızı kutlayın. Kilonuzu kaydedin, antrenman tutarlılığını takip edin ve zaman içindeki güç kazanımlarınızı görün. Tutarlılık anahtardır ve sonuçları görmenize yardımcı olmak için buradayız.
      </p>
      <ProgressTracker />
    </div>
  );
}
