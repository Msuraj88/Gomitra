import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Crown, Shield, Truck, Gift } from "lucide-react";

const benefits = [
  {
    icon: Crown,
    title: "VIP Priority",
    description: "Get priority delivery slots and customer support"
  },
  {
    icon: Shield,
    title: "Quality Guarantee", 
    description: "100% fresh products with money-back guarantee"
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Enjoy free delivery on all orders above ₹199"
  },
  {
    icon: Gift,
    title: "Exclusive Offers",
    description: "Access to member-only deals and seasonal discounts"
  }
];

export function VipMembership() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full mb-4">
              <Crown className="h-5 w-5" />
              <span className="text-sm font-semibold">VIP MEMBERSHIP</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Join VIP & Save Big
            </h2>
            <p className="text-lg text-muted-foreground">
              Get exclusive access to premium products with up to 40% savings
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-0 bg-card/70 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <div className="mb-6">
                <span className="text-3xl font-bold text-primary">₹99</span>
                <span className="text-muted-foreground ml-2">/ month</span>
              </div>
              <div className="space-y-2 mb-6">
                <p className="text-sm text-muted-foreground">✅ Unlimited free delivery</p>
                <p className="text-sm text-muted-foreground">✅ Up to 40% discount on all products</p>
                <p className="text-sm text-muted-foreground">✅ Priority customer support</p>
                <p className="text-sm text-muted-foreground">✅ Early access to new products</p>
              </div>
              <Button 
                size="lg" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}