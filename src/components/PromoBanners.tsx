import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import honeyImage from "@/assets/honey.png";
import almondButterImage from "@/assets/almond-butter (1).png";

export function PromoBanners() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Honey Banner */}
          <div className="bg-amber-200 rounded-2xl p-6 flex flex-col justify-between min-h-[250px]">
            <div>
              <p className="text-sm text-foreground/70 mb-1">Organic pure honey</p>
              <p className="text-xl font-bold text-foreground">$Run offer</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={honeyImage}
                alt="Organic Pure Honey" 
                className="w-32 h-32 object-contain"
              />
            </div>
          </div>

          {/* Super Grocery Collection */}
          <div className="bg-green-100 rounded-2xl p-6 flex flex-col justify-between min-h-[250px] relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center">
              <div className="text-center">
                <p className="text-xs font-bold">UPTO</p>
                <p className="text-lg font-bold">20%</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-foreground/70 mb-1">Limited time only</p>
              <p className="text-xl font-bold text-foreground mb-4">Super grocery<br/>collection</p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Shop Now
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
            <div className="flex justify-center mt-4">
              <img 
                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200&h=150&fit=crop" 
                alt="Groceries" 
                className="w-full h-32 object-contain"
              />
            </div>
          </div>

          {/* Almond Butter Banner */}
          <div className="bg-pink-100 rounded-2xl p-6 flex flex-col justify-between min-h-[250px]">
            <div>
              <p className="text-sm text-foreground/70 mb-1">Organic almond butter</p>
              <p className="text-xl font-bold text-foreground">$Run offer</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={almondButterImage}
                alt="Organic Almond Butter" 
                className="w-32 h-32 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
