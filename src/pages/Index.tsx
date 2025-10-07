import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProductCategories } from "@/components/ProductCategories";
import { PromoBanners } from "@/components/PromoBanners";
import { PopularProducts } from "@/components/PopularProducts";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { SaleBanner } from "@/components/SaleBanner";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ProductCategories />
      <PromoBanners />
      <PopularProducts />
      <FeaturedProducts />
      <SaleBanner />
      <Features />
      <Footer />
    </div>
  );
};

export default Index;
