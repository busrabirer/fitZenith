import { ProgressTracker } from '@/components/progress/progress-tracker';
import { LineChart } from 'lucide-react';

export default function ProgressPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex items-center gap-4 mb-4">
        <LineChart className="w-10 h-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">Track Your Progress</h1>
      </div>
      <p className="text-lg text-muted-foreground mb-6 max-w-4xl">
        Visualize your hard work and celebrate your achievements. Log your weight, track workout consistency, and see your strength gains over time. Consistency is key, and we're here to help you see the results.
      </p>
      <ProgressTracker />
    </div>
  );
}
