import { Truck, Headphones, Shield, RotateCcw } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Delivery in 24/Hrs"
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Quick response 24/7"
  },
  {
    icon: Shield,
    title: "Pay Securely",
    description: "100% Secure Payment"
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Return in 7 Days"
  }
];

export function Features() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
