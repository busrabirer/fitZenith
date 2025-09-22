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
    name: 'Monthly',
    price: '$19.99',
    period: '/month',
    features: [
      'Unlimited AI Plan Generation',
      'Advanced Progress Tracking',
      'Email Support',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '$199.99',
    period: '/year',
    features: [
      'Unlimited AI Plan Generation',
      'Advanced Progress Tracking',
      'Priority Email Support',
      'Early Access to New Features',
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
        title: 'Subscription Confirmed!',
        description: `You are now subscribed to the ${selectedPlan} plan.`,
      });
    }
  };
  
  const handleCancel = () => {
    setCurrentPlan(null);
    localStorage.removeItem('fitzenith-subscription');
    toast({
      title: 'Subscription Cancelled',
      description: 'Your subscription has been successfully cancelled.',
    });
  };

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <div className="max-w-4xl mx-auto">
      {currentPlan ? (
        <Card>
          <CardHeader>
            <CardTitle>Your Current Plan</CardTitle>
            <CardDescription>You are subscribed to the {currentPlan} plan. Thank you for being a member!</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Manage your subscription below.</p>
          </CardContent>
          <CardFooter>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive">Cancel Subscription</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will cancel your current subscription. You will lose access to premium features at the end of your billing cycle.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Keep Subscription</AlertDialogCancel>
                    <AlertDialogAction onClick={handleCancel}>Confirm Cancellation</AlertDialogAction>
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
                  {plan.popular && <Badge variant="default"><Star className="mr-2 h-4 w-4" />Most Popular</Badge>}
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
                      Choose {plan.name}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirm Your Subscription</AlertDialogTitle>
                      <AlertDialogDescription>
                        You are about to subscribe to the {selectedPlan} plan for {plans.find(p => p.id === selectedPlan)?.price}.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleSubscribe}>Confirm</AlertDialogAction>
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
