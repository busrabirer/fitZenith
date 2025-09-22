"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Star } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

type Plan = 'monthly' | 'yearly' | null;

const plans = [
  {
    id: 'monthly',
    name: 'Aylık',
    price: '₺299.99',
    period: '/ay',
    features: [
      'Sınırsız Yapay Zeka Planı Oluşturma',
      'Gelişmiş İlerleme Takibi',
      'E-posta Desteği',
    ],
  },
  {
    id: 'yearly',
    name: 'Yıllık',
    price: '₺2999.99',
    period: '/yıl',
    features: [
      'Sınırsız Yapay Zeka Planı Oluşturma',
      'Gelişmiş İlerleme Takibi',
      'Öncelikli E-posta Desteği',
      'Yeni Özelliklere Erken Erişim',
    ],
    popular: true,
  },
];

export function SubscriptionPlans() {
  const [currentPlan, setCurrentPlan] = useState<Plan>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan>(null);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  
  useEffect(() => {
    setIsClient(true);
    const savedPlan = localStorage.getItem('fitzenith-subscription') as Plan;
    if (savedPlan) {
      setCurrentPlan(savedPlan);
    }
  }, []);

  const handleSubscribe = () => {
    if (selectedPlan) {
      setCurrentPlan(selectedPlan);
      localStorage.setItem('fitzenith-subscription', selectedPlan);
      toast({
        title: 'Abonelik Onaylandı!',
        description: `${selectedPlan === 'monthly' ? 'Aylık' : 'Yıllık'} plana abone oldunuz.`,
      });
    }
  };
  
  const handleCancel = () => {
    setCurrentPlan(null);
    localStorage.removeItem('fitzenith-subscription');
    toast({
      title: 'Abonelik İptal Edildi',
      description: 'Aboneliğiniz başarıyla iptal edildi.',
    });
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      {currentPlan ? (
        <Card>
          <CardHeader>
            <CardTitle>Mevcut Planınız</CardTitle>
            <CardDescription>{currentPlan === 'monthly' ? 'Aylık' : 'Yıllık'} plana abonesiniz. Üye olduğunuz için teşekkür ederiz!</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Aboneliğinizi aşağıdan yönetebilirsiniz.</p>
          </CardContent>
          <CardFooter>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive">Aboneliği İptal Et</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Emin misiniz?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Bu işlem mevcut aboneliğinizi iptal edecektir. Faturalandırma döneminizin sonunda premium özelliklere erişiminizi kaybedeceksiniz.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Aboneliği Sürdür</AlertDialogCancel>
                    <AlertDialogAction onClick={handleCancel}>İptali Onayla</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
          </CardFooter>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan) => (
            <Card key={plan.id} className={`flex flex-col ${plan.popular ? 'border-primary shadow-lg shadow-primary/20' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                  {plan.popular && <Badge variant="default"><Star className="mr-2 h-4 w-4" />En Popüler</Badge>}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button onClick={() => setSelectedPlan(plan.id as Plan)} className="w-full" variant={plan.popular ? "default" : "secondary"}>
                      {plan.name} Planı Seç
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Aboneliğinizi Onaylayın</AlertDialogTitle>
                      <AlertDialogDescription>
                        {plans.find(p => p.id === selectedPlan)?.name} planına {plans.find(p => p.id === selectedPlan)?.price} karşılığında abone olmak üzeresiniz.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>İptal</AlertDialogCancel>
                      <AlertDialogAction onClick={handleSubscribe}>Onayla</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
