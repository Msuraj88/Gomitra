import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import vegetablesImg from "@/assets/vegetables.jpg";
import cowMilkImg from "@/assets/cow-milk.jpg";
import eggsImg from "@/assets/eggs.jpg";
import fruitsImg from "@/assets/fruits.jpg";
import gheeImg from "@/assets/ghee-oils.jpg";
import buffaloMilkImg from "@/assets/buffalo-milk.jpg";
import a2MilkImg from "@/assets/a2-milk.jpg";

const categories = [
  { name: "All Products", image: vegetablesImg },
  { name: "Vegetables", image: vegetablesImg },
  { name: "Milk & Dairy", image: cowMilkImg },
  { name: "Eggs", image: eggsImg },
  { name: "Fruits", image: fruitsImg },
  { name: "Ghee & Oils", image: gheeImg },
];

const products = [
  { id: 1, name: "Fresh Tomatoes", price: 45, rating: 4.5, image: vegetablesImg, category: "Vegetables" },
  { id: 2, name: "Cow Milk (1L)", price: 60, rating: 4.8, image: cowMilkImg, category: "Milk & Dairy" },
  { id: 3, name: "Farm Eggs (12pcs)", price: 85, rating: 4.7, image: eggsImg, category: "Eggs" },
  { id: 4, name: "Fresh Apples", price: 120, rating: 4.6, image: fruitsImg, category: "Fruits" },
  { id: 5, name: "Organic Carrots", price: 40, rating: 4.5, image: vegetablesImg, category: "Vegetables" },
  { id: 6, name: "Buffalo Milk (1L)", price: 70, rating: 4.9, image: cowMilkImg, category: "Milk & Dairy" },
  { id: 7, name: "Brown Eggs (6pcs)", price: 50, rating: 4.4, image: eggsImg, category: "Eggs" },
  { id: 8, name: "Seasonal Fruits Mix", price: 150, rating: 4.7, image: fruitsImg, category: "Fruits" },
];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredProducts = selectedCategory === "All Products" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-muted">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-background rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Categories Sidebar */}
            <aside className="w-full md:w-64 flex-shrink-0">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-4 text-foreground">Categories</h2>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.name}
                        onClick={() => setSelectedCategory(category.name)}
                        className={`w-full text-left rounded-lg transition-colors overflow-hidden ${
                          selectedCategory === category.name
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-secondary text-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-3 p-2">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                            <img 
                              src={category.image} 
                              alt={category.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="font-medium">{category.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-foreground">
                  {selectedCategory}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {filteredProducts.length} products found
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="group overflow-hidden">
                    <CardContent className="p-0">
                      <Link to={`/product/${product.id}`}>
                        <div className="relative aspect-square overflow-hidden bg-secondary">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              toggleFavorite(product.id);
                            }}
                            className="absolute top-2 right-2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                          >
                            <Heart
                              className={`h-5 w-5 ${
                                favorites.includes(product.id)
                                  ? "fill-red-500 text-red-500"
                                  : "text-foreground"
                              }`}
                            />
                          </button>
                        </div>
                      </Link>

                      <div className="p-4">
                        <Link to={`/product/${product.id}`}>
                          <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-1 mt-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-muted-foreground">
                            {product.rating}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xl font-bold text-foreground">
                            ₹{product.price}
                          </span>
                          <Button size="sm">
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            Add
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
