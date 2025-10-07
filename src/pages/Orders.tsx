import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";

export default function Orders() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  // Mock orders data
  const orders = [
    {
      id: "ORD-001",
      date: "2024-01-15",
      status: "Delivered",
      total: 450,
      items: 3,
    },
    {
      id: "ORD-002",
      date: "2024-01-18",
      status: "Processing",
      total: 280,
      items: 2,
    },
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-muted">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-background rounded-2xl p-6 md:p-8">
            <h1 className="text-3xl font-bold text-foreground mb-8">My Orders</h1>

            {orders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  No orders yet
                </h2>
                <p className="text-muted-foreground mb-6">
                  Start shopping to see your orders here
                </p>
                <Link to="/products">
                  <Button size="lg">Browse Products</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle className="text-lg">Order {order.id}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            Placed on {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge
                          variant={
                            order.status === "Delivered" ? "default" : "secondary"
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col sm:flex-row justify-between gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            {order.items} items
                          </p>
                          <p className="text-lg font-bold text-primary mt-1">
                            ₹{order.total}
                          </p>
                        </div>
                        <Button variant="outline">View Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
