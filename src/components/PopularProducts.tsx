import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart } from "lucide-react";

const tabs = ["View All", "New Arrivals", "Fresh Fruits", "Best Sellers"];

const products = [
  { id: 1, name: "Avocado Bliss", price: 12.00, rating: 4.5, reviews: 10, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=200&h=200&fit=crop", discount: "-50%" },
  { id: 2, name: "Pure Green Bliss", price: 18.00, oldPrice: 22.00, rating: 4.8, reviews: 15, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&h=200&fit=crop" },
  { id: 3, name: "Berry Burst Pack", price: 21.00, oldPrice: 25.00, rating: 4.9, reviews: 22, image: "https://images.unsplash.com/photo-1587049352846-4a222e784eaf?w=200&h=200&fit=crop" },
  { id: 4, name: "Spicy Green Chili", price: 8.00, rating: 4.2, reviews: 8, image: "https://images.unsplash.com/photo-1583663848850-46af132dc08e?w=200&h=200&fit=crop", sale: "SALE" },
  { id: 5, name: "Green Crunch", price: 15.00, rating: 4.6, reviews: 12, image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=200&h=200&fit=crop" },
  { id: 6, name: "Bloom Delight", price: 16.00, rating: 4.3, reviews: 9, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200&h=200&fit=crop" },
  { id: 7, name: "Vibrant Pepper", price: 6.00, rating: 4.4, reviews: 11, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=200&h=200&fit=crop" },
  { id: 8, name: "Crisp Refresher", price: 21.00, rating: 4.7, reviews: 18, image: "https://images.unsplash.com/photo-1586069127097-fdbbb86c2337?w=200&h=200&fit=crop", discount: "-20%" },
  { id: 9, name: "Crisp Leaf Luxury", price: 24.00, rating: 4.1, reviews: 7, image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=200&h=200&fit=crop" },
  { id: 10, name: "Fresh Pumpkin", price: 31.00, oldPrice: 42.00, rating: 4.6, reviews: 14, image: "https://images.unsplash.com/photo-1569976710208-b52636b52c09?w=200&h=200&fit=crop", discount: "-20%" },
];

export function PopularProducts() {
  const [activeTab, setActiveTab] = useState("View All");

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Popular Products
          </h2>
          <div className="hidden md:flex gap-2">
            {tabs.map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? "default" : "ghost"}
                onClick={() => setActiveTab(tab)}
                className={activeTab === tab ? "bg-primary text-primary-foreground" : ""}
              >
                {tab}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-card rounded-xl p-4 border border-border hover:shadow-lg transition-shadow group"
            >
              <div className="relative mb-4">
                {product.discount && (
                  <span className="absolute top-2 left-2 bg-amber-400 text-foreground text-xs font-bold px-2 py-1 rounded">
                    {product.discount}
                  </span>
                )}
                {product.sale && (
                  <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                    {product.sale}
                  </span>
                )}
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
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>
                  {product.oldPrice && (
                    <span className="text-sm text-muted-foreground line-through ml-2">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
              <Button 
                className="w-full mt-3 bg-muted hover:bg-primary hover:text-primary-foreground text-foreground transition-colors"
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
