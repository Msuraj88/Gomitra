import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Heart, User, Package, Home, CreditCard, MapPin, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";

const menuItems = [
  { title: "Dashboard", icon: Home, path: "/dashboard", subtitle: "Overview" },
  { title: "My Orders", icon: Package, path: "/orders", subtitle: "Track your orders" },
  { title: "Cart", icon: ShoppingBag, path: "/cart", subtitle: "View cart items" },
  { title: "Favorites", icon: Heart, path: "/favorites", subtitle: "Saved products" },
  { title: "Addresses", icon: MapPin, path: "/account", subtitle: "Delivery addresses" },
  { title: "Payment Methods", icon: CreditCard, path: "/account", subtitle: "Saved cards" },
  { title: "Account Settings", icon: Settings, path: "/account", subtitle: "Profile settings" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const { cartCount } = useCart();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  const userName = localStorage.getItem("userName") || "User";

  const DashboardOverview = (
    <>
      <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {userName}!</h1>
      <p className="text-muted-foreground mb-8">Here's what's happening with your account</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">0</p>
                <p className="text-sm text-muted-foreground">Total Orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{cartCount}</p>
                <p className="text-sm text-muted-foreground">Cart Items</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">0</p>
                <p className="text-sm text-muted-foreground">Favorites</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">No orders yet</p>
          <Link to="/products">
            <Button>Start Shopping</Button>
          </Link>
        </CardContent>
      </Card>
    </>
  );

  const OrdersContent = (
    <Card>
      <CardHeader>
        <CardTitle>My Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">You have no orders yet.</p>
        <Link to="/products">
          <Button className="mt-4">Shop Now</Button>
        </Link>
      </CardContent>
    </Card>
  );

  const CartContent = (
    <Card>
      <CardHeader>
        <CardTitle>Your Cart</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">You have {cartCount} items in your cart.</p>
        <Link to="/cart">
          <Button className="mt-4">Go to Cart</Button>
        </Link>
      </CardContent>
    </Card>
  );

  const SimpleContent = (title: string, desc: string, cta?: { label: string; to: string }) => (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{desc}</p>
        {cta && (
          <Link to={cta.to}>
            <Button className="mt-4">{cta.label}</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return DashboardOverview;
      case "My Orders":
        return OrdersContent;
      case "Cart":
        return CartContent;
      case "Favorites":
        return SimpleContent("Favorites", "No favorites yet.");
      case "Addresses":
        return SimpleContent("Addresses", "No addresses added yet.");
      case "Payment Methods":
        return SimpleContent("Payment Methods", "No saved cards yet.");
      case "Account Settings":
        return SimpleContent("Account Settings", "Manage your profile settings.", { label: "Open Account", to: "/account" });
      default:
        return DashboardOverview;
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-muted">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-background rounded-2xl overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Left Sidebar Tabs */}
              <div className="md:w-64 border-r border-border bg-muted/30">
                <div className="p-6">
                  <h2 className="text-lg font-bold text-foreground mb-1">{userName}</h2>
                  <p className="text-sm text-muted-foreground">Manage your account</p>
                </div>
                <nav className="space-y-1 p-3">
                  {menuItems.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => setActiveTab(item.title)}
                      className={cn(
                        "w-full flex items-start gap-3 p-3 rounded-lg transition-colors text-left",
                        activeTab === item.title ? "bg-primary/10 text-primary" : "hover:bg-muted text-foreground"
                      )}
                    >
                      <item.icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{item.title}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{item.subtitle}</div>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Right Content Area */}
              <div className="flex-1 p-6 md:p-8">{renderContent()}</div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

