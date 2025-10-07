import { Button } from "@/components/ui/button";
import { Star, ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";

const products = [
  { id: 1, name: "Bloom Delight", price: 32.00, rating: 4.8, reviews: 15, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200&h=200&fit=crop" },
  { id: 2, name: "Vibrant Pepper", price: 21.00, rating: 4.6, reviews: 13, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=200&h=200&fit=crop" },
  { id: 3, name: "Crisp Refresher", price: 38.00, rating: 4.8, reviews: 20, image: "https://images.unsplash.com/photo-1586069127097-fdbbb86c2337?w=200&h=200&fit=crop" },
  { id: 4, name: "Crisp Leaf Luxury", price: 27.00, rating: 4.1, reviews: 17, image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=200&h=200&fit=crop" },
  { id: 5, name: "Fresh Pumpkin", price: 24.00, rating: 4.6, reviews: 30, image: "https://images.unsplash.com/photo-1569976710208-b52636b52c09?w=200&h=200&fit=crop" },
];

export function FeaturedProducts() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Featured Products
          </h2>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="default" size="icon" className="rounded-full bg-primary">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-card rounded-xl p-4 border border-border hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-sm">{product.name}</h3>
              <div className="flex items-center gap-1 mb-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="text-sm text-muted-foreground">{product.rating}</span>
                <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>
              </div>
              <Button 
                className="w-full bg-muted hover:bg-primary hover:text-primary-foreground text-foreground transition-colors"
                size="sm"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add To Cart
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
