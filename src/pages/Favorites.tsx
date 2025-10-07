import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import vegetablesImg from "@/assets/vegetables.jpg";
import cowMilkImg from "@/assets/cow-milk.jpg";
import fruitsImg from "@/assets/fruits.jpg";

type FavoriteProduct = {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
};

export default function Favorites() {
  const [favorites, setFavorites] = useState<FavoriteProduct[]>([
    { id: 1, name: "Fresh Tomatoes", price: 45, rating: 4.5, image: vegetablesImg },
    { id: 2, name: "Cow Milk (1L)", price: 60, rating: 4.8, image: cowMilkImg },
    { id: 4, name: "Fresh Apples", price: 120, rating: 4.6, image: fruitsImg },
  ]);

  const removeFavorite = (id: number) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  if (favorites.length === 0) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-muted flex items-center justify-center">
          <div className="text-center">
            <Heart className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6">Start adding products to your wishlist!</p>
            <Link to="/products">
              <Button size="lg">Browse Products</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-muted">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-background rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground">My Favorites</h1>
                <p className="text-muted-foreground mt-1">
                  {favorites.length} {favorites.length === 1 ? 'product' : 'products'} saved
                </p>
              </div>
              <Button variant="outline" onClick={() => setFavorites([])}>
                Clear All
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((product) => (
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
                            removeFavorite(product.id);
                          }}
                          className="absolute top-2 right-2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                        >
                          <Trash2 className="h-5 w-5 text-destructive" />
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
      <Footer />
    </>
  );
}
