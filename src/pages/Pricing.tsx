import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, Infinity } from "lucide-react";
import { usageService } from "@/services/usageService";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const pricingTiers = [
  {
    name: "Basic",
    price: 250,
    queries: 10000,
    icon: Star,
    description: "Perfect for getting started",
    features: [
      "10,000 queries per subject",
      "Basic analytics",
      "Question explanations",
      "Progress tracking",
      "Email support"
    ],
    popular: false
  },
  {
    name: "Standard",
    price: 600,
    queries: 30000,
    icon: Zap,
    description: "Most popular choice",
    features: [
      "30,000 queries per subject",
      "Advanced analytics",
      "AI chat support",
      "Detailed insights",
      "Performance metrics",
      "Priority support"
    ],
    popular: true
  },
  {
    name: "Pro",
    price: 1500,
    queries: 100000,
    icon: Check,
    description: "For serious students",
    features: [
      "100,000 queries per subject",
      "Premium analytics",
      "Unlimited chat support",
      "Custom study plans",
      "Mock test insights",
      "Personal mentor",
      "Exam predictions"
    ],
    popular: false
  },
  {
    name: "Unlimited",
    price: 3000,
    queries: 300000,
    icon: Infinity,
    description: "Fair-use unlimited",
    features: [
      "Fair-use unlimited queries",
      "All premium features",
      "Custom analytics dashboard",
      "Dedicated support manager",
      "Early access to new features",
      "Advanced AI tutoring",
      "Personalized coaching",
      "Guaranteed success program"
    ],
    popular: false
  }
];

const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];

export default function Pricing() {
  const [tokenBalances, setTokenBalances] = useState<Record<string, number>>({});
  const { toast } = useToast();

  useEffect(() => {
    const balances: Record<string, number> = {};
    subjects.forEach(subject => {
      balances[subject] = usageService.getRemainingTokens(subject);
    });
    setTokenBalances(balances);
  }, []);

  const handlePurchase = (tier: typeof pricingTiers[0], subject: string) => {
    // Simulate purchase by adding tokens
    usageService.addTokens(subject, tier.queries);
    
    // Update local state
    setTokenBalances(prev => ({
      ...prev,
      [subject]: (prev[subject] || 0) + tier.queries
    }));

    toast({
      title: "Purchase Successful! 🎉",
      description: `Added ${tier.queries.toLocaleString()} queries to ${subject}`,
    });
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Choose Your Study Plan
        </h1>
        <p className="text-lg text-muted-foreground">
          Unlock unlimited learning potential with our flexible pricing tiers.
          Each plan is <strong>per subject</strong> to match your study needs.
        </p>
      </div>

      {/* Current Token Balance */}

      {/* Pricing Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {pricingTiers.map((tier) => (
          <Card
            key={tier.name}
            className={`surface relative ${
              tier.popular ? "ring-2 ring-primary shadow-strong" : ""
            }`}
          >
            {tier.popular && (
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                Most Popular
              </Badge>
            )}

            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <tier.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl font-bold text-foreground">
                {tier.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {tier.description}
              </p>

              <div className="mt-4">
                <div className="text-3xl font-bold text-foreground">
                  ₹{tier.price}
                </div>
                <p className="text-sm text-muted-foreground">
                  {tier.name === "Unlimited"
                    ? "Fair-use"
                    : `${(tier.queries / 1000).toFixed(0)}K queries`}{" "}
                  per subject
                </p>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-border">
                <div
                  className="space-y-2"
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                  }}
                >
                  <Button
                    variant={tier.popular ? "default" : "outline"}
                    style={{
                      alignSelf: "center",
                      width: "100%",
                    }}
                    className="bg-blue-600 text-white  "
                  >
                    Pay Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pricing Comparison Table */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
          Feature Comparison
        </h2>

        <Card className="surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-semibold text-foreground">
                    Features
                  </th>
                  {pricingTiers.map((tier) => (
                    <th
                      key={tier.name}
                      className="text-center p-4 font-semibold text-foreground min-w-32"
                    >
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">
                    Queries per subject
                  </td>
                  <td className="text-center p-4">10,000</td>
                  <td className="text-center p-4">30,000</td>
                  <td className="text-center p-4">100,000</td>
                  <td className="text-center p-4">Unlimited*</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">AI Chat Support</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">
                    Advanced Analytics
                  </td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">Personal Mentor</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">
                    Success Guarantee
                  </td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">
                    <Check className="h-4 w-4 text-success mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          * Fair-use policy applies. Soft cap at 300K queries with rate limiting
          for bursts.
        </p>
      </div>
    </div>
  )
}