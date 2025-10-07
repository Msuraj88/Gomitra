import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingCart, Star, Minus, Plus, ChevronLeft } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import vegetablesImg from "@/assets/vegetables.jpg";

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock product data - in real app, fetch based on id
  const product = {
    id: id,
    name: "Fresh Tomatoes",
    price: 45,
    rating: 4.5,
    reviews: 128,
    image: vegetablesImg,
    description: "Fresh, organically grown tomatoes handpicked from local farms. Rich in vitamins and perfect for your daily cooking needs.",
    category: "Vegetables",
    inStock: true,
    weight: "500g",
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <>
      <Header />
      <div className="min-h-screen bg-muted">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-background rounded-2xl p-6 md:p-8">
            <Link to="/products" className="inline-flex items-center text-primary hover:underline mb-6">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Products
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="relative aspect-square bg-secondary rounded-2xl overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 p-3 rounded-full bg-background/80 hover:bg-background transition-colors"
                >
                  <Heart
                    className={`h-6 w-6 ${
                      isFavorite ? "fill-red-500 text-red-500" : "text-foreground"
                    }`}
                  />
                </button>
              </div>

              {/* Product Info */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-foreground">{product.rating}</span>
                  </div>
                  <span className="text-muted-foreground">({product.reviews} reviews)</span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    product.inStock 
                      ? "bg-green-100 text-green-700" 
                      : "bg-red-100 text-red-700"
                  }`}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="text-4xl font-bold text-primary mb-6">
                  ₹{product.price}
                  <span className="text-lg text-muted-foreground font-normal ml-2">
                    per {product.weight}
                  </span>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Quantity
                  </label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-xl font-semibold text-foreground w-12 text-center">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={incrementQuantity}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button size="lg" className="flex-1">
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button size="lg" variant="outline">
                    Buy Now
                  </Button>
                </div>

                {/* Additional Info Tabs */}
                <Card className="mt-8">
                  <CardContent className="p-6">
                    <Tabs defaultValue="details">
                      <TabsList className="w-full">
                        <TabsTrigger value="details" className="flex-1">Details</TabsTrigger>
                        <TabsTrigger value="nutrition" className="flex-1">Nutrition</TabsTrigger>
                        <TabsTrigger value="reviews" className="flex-1">Reviews</TabsTrigger>
                      </TabsList>
                      <TabsContent value="details" className="mt-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Category:</span>
                            <span className="font-medium text-foreground">{product.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Weight:</span>
                            <span className="font-medium text-foreground">{product.weight}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Availability:</span>
                            <span className="font-medium text-foreground">
                              {product.inStock ? "In Stock" : "Out of Stock"}
                            </span>
                          </div>
                        </div>
                      </TabsContent>
                      <TabsContent value="nutrition" className="mt-4 text-sm text-muted-foreground">
                        Nutritional information coming soon...
                      </TabsContent>
                      <TabsContent value="reviews" className="mt-4 text-sm text-muted-foreground">
                        Customer reviews coming soon...
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
