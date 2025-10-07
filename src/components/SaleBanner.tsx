import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function SaleBanner() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="bg-primary rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            {/* Left - Image */}
            <div className="relative bg-green-100/30 p-8">
              <img 
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop" 
                alt="Fresh Vegetables" 
                className="w-full h-64 object-cover rounded-2xl"
              />
            </div>

            {/* Right - Content */}
            <div className="p-8 md:p-12 text-primary-foreground relative">
              <div className="absolute top-8 right-8 bg-amber-400 text-foreground rounded-full w-20 h-20 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-xs font-bold">UPTO</p>
                  <p className="text-2xl font-bold">20%</p>
                  <p className="text-xs">OFF</p>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Super Sale Vegetables
              </h2>
              <p className="text-primary-foreground/90 mb-6">
                Discover a world of fresh produce, quality meats, are have in your fingertips.
              </p>
              <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-medium">
                Shop Now
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
