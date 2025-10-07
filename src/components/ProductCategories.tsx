import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import vegetablesImg from "@/assets/vegetables.jpg";
import cowMilkImg from "@/assets/cow-milk.jpg";
import a2MilkImg from "@/assets/a2-milk.jpg";
import buffaloMilkImg from "@/assets/buffalo-milk.jpg";
import eggsImg from "@/assets/eggs.jpg";
import gheeImg from "@/assets/ghee-oils.jpg";
import fruitsImg from "@/assets/fruits.jpg";

const categories = [
  { id: 1, name: "Vegetables", image: vegetablesImg },
  { id: 2, name: "Cow Milk", image: cowMilkImg },
  { id: 3, name: "A2 Milk", image: a2MilkImg },
  { id: 4, name: "Buffalo Milk", image: buffaloMilkImg },
  { id: 5, name: "Eggs", image: eggsImg },
  { id: 6, name: "Ghee & Oils", image: gheeImg },
  { id: 7, name: "Fruits", image: fruitsImg },
  { id: 8, name: "Fresh Vegetables", image: vegetablesImg },
  { id: 9, name: "Dairy Products", image: cowMilkImg },
  { id: 10, name: "Organic Fruits", image: fruitsImg },
];

export function ProductCategories() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Featured Categories
          </h2>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {categories.map((category) => (
              <CarouselItem key={category.id} className="pl-4 basis-1/2 md:basis-1/4 lg:basis-1/6">
                <div className="flex flex-col items-center gap-3 cursor-pointer group">
                  <div className="w-full aspect-[4/3] bg-secondary rounded-xl overflow-hidden transition-transform group-hover:scale-105">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-medium text-foreground text-center">{category.name}</span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0" />
          <CarouselNext className="right-0" />
        </Carousel>
      </div>
    </section>
  );
}
