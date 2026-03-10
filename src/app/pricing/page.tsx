import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

const plans = [
  {
    name: "Basic",
    price: "₹1,499",
    period: "per month",
    description: "Perfect for beginners getting started with fitness.",
    features: [
      "Access to gym floor",
      "Standard equipment use",
      "Locker room access",
      "Mobile app access",
      "1 Guest pass per month"
    ],
    buttonText: "Start Free Trial",
    popular: false
  },
  {
    name: "Premium",
    price: "₹2,999",
    period: "per month",
    description: "Our most popular plan for regular gym-goers.",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "AI Workout Recommender",
      "1 Trainer consultation/mo",
      "Sauna & Spa access",
      "5 Guest passes per month"
    ],
    buttonText: "Join Premium",
    popular: true
  },
  {
    name: "Elite",
    price: "₹4,999",
    period: "per month",
    description: "For those who want the absolute best experience.",
    features: [
      "Everything in Premium",
      "Personal trainer access (4x/mo)",
      "Nutrition planning",
      "Private locker with laundry",
      "Priority class booking",
      "Unlimited guest passes"
    ],
    buttonText: "Get Elite Access",
    popular: false
  }
];

export default function PricingPage() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-headline">Membership Plans</h1>
          <p className="text-lg text-muted-foreground">Choose the plan that fits your lifestyle and goals. No hidden fees, cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <Card key={idx} className={`relative flex flex-col h-full ${plan.popular ? 'border-primary border-2 shadow-xl scale-105 z-10' : ''}`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              )}
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-2xl font-headline mb-2">{plan.name}</CardTitle>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-4">{plan.description}</p>
              </CardHeader>
              <CardContent className="flex-grow pt-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pb-8 pt-4">
                <Button className="w-full h-12 text-lg" variant={plan.popular ? 'default' : 'outline'}>
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-24 bg-card rounded-2xl p-8 md:p-12 border text-center">
          <h2 className="text-3xl mb-4">Corporate Memberships</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Boost your team's productivity and health. We offer custom plans for companies of all sizes.
          </p>
          <Button variant="secondary" size="lg">Contact for Custom Quote</Button>
        </div>
      </div>
    </div>
  );
}
