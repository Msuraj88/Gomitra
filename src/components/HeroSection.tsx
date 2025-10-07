import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroGrocery from "@/assets/hero-grocery.png";

export function HeroSection() {
  return (
    <section className="py-6">
      <div className="container mx-auto px-4 bg-secondary rounded-2xl py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left - Image */}
          <div className="flex justify-center">
            <img 
              src={heroGrocery}
              alt="Fresh Groceries" 
              className="w-full max-w-md object-contain"
            />
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Fresh Vegetable For A Healthier Life.
            </h1>
            <p className="text-muted-foreground text-lg">
              Vegetables contain many vitamins and good for your health.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium flex items-center gap-2">
              Shop Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
