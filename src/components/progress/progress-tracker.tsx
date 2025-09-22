"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Trash2, TrendingUp } from 'lucide-react';

interface WeightEntry {
  date: string;
  weight: number;
}

const ChartTooltipContent = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Tarih
            </span>
            <span className="font-bold text-muted-foreground">
              {label}
            </span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Kilo (kg)
            </span>
            <span className="font-bold text-foreground">
              {payload[0].value}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};


export function ProgressTracker() {
  const [weightData, setWeightData] = useState<WeightEntry[]>([]);
  const [currentWeight, setCurrentWeight] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedWeight = localStorage.getItem('fitzenith-weightData');
      if (savedWeight) {
        setWeightData(JSON.parse(savedWeight));
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('fitzenith-weightData', JSON.stringify(weightData));
    } catch (error) {
       console.error("Failed to save data to localStorage", error);
    }
  }, [weightData]);

  const handleAddWeight = () => {
    if (!currentWeight || isNaN(parseFloat(currentWeight))) {
      toast({
        title: 'Geçersiz Girdi',
        description: 'Lütfen geçerli bir kilo girin.',
        variant: 'destructive',
      });
      return;
    }
    const newEntry: WeightEntry = {
      date: format(new Date(), 'd MMM, yyyy'),
      weight: parseFloat(currentWeight),
    };

    const existingEntryIndex = weightData.findIndex(d => d.date === newEntry.date);
    if(existingEntryIndex > -1){
        const updatedData = [...weightData];
        updatedData[existingEntryIndex] = newEntry;
        setWeightData(updatedData);
    } else {
        setWeightData([...weightData, newEntry].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    }
    
    setCurrentWeight('');
    toast({
      title: 'Kilo Kaydedildi!',
      description: `Bugün için ${newEntry.weight}kg başarıyla kaydedildi.`,
    });
  };

  const clearHistory = () => {
    setWeightData([]);
    toast({
      title: 'Geçmiş Temizlendi',
      description: 'Kilo takip geçmişiniz kaldırıldı.',
    });
  }

  const sortedData = [...weightData].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Kilo İlerlemesi</CardTitle>
          <CardDescription>Zaman içindeki kilo değişikliklerinizi takip edin.</CardDescription>
        </CardHeader>
        <CardContent>
          {weightData.length > 1 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={sortedData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 5', 'dataMax + 5']}/>
                <Tooltip content={<ChartTooltipContent />} cursor={{ fill: 'hsl(var(--muted))' }} />
                <Line type="monotone" dataKey="weight" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex flex-col items-center justify-center text-center bg-muted/50 rounded-lg">
                <TrendingUp className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Grafik görüntülemek için yeterli veri yok.</p>
              <p className="text-sm text-muted-foreground">İlerlemenizi görmek için en az iki farklı güne ait kilonuzu kaydedin.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bugünkü Kilonuzu Kaydedin</CardTitle>
          <CardDescription>Mevcut kilonuzu kilogram cinsinden girin.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="weight">Kilo (kg)</Label>
            <Input
              id="weight"
              type="number"
              value={currentWeight}
              onChange={(e) => setCurrentWeight(e.target.value)}
              placeholder="ör. 75.5"
            />
          </div>
          <Button onClick={handleAddWeight} className="w-full">
            Kilo Kaydet
          </Button>
          {weightData.length > 0 && (
            <Button onClick={clearHistory} variant="destructive" className="w-full">
              <Trash2 className="mr-2 h-4 w-4" /> Geçmişi Temizle
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
