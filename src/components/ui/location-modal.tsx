import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Building2, Building, Globe } from "lucide-react";

interface LocationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const popularCities = [
  { name: "Bangalore", icon: Building2 },
  { name: "Chandigarh", icon: Building },
  { name: "Chennai", icon: Building2 },
  { name: "Delhi NCR", icon: Building },
  { name: "Hyderabad", icon: Building2 },
  { name: "Jaipur", icon: Building },
  { name: "Mumbai", icon: Building2 },
  { name: "Pune", icon: Building },
];

const otherCities = [
  "Coimbatore", "Guntur", "Kolkata", 
  "Lucknow", "Mysore", "Nashik",
  "Surat", "Vijayawada", "Warangal"
];

export function LocationModal({ open, onOpenChange }: LocationModalProps) {
  const [selectedCity, setSelectedCity] = useState<string>("");

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    // Close modal after selection
    setTimeout(() => onOpenChange(false), 300);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-center">Select Location</DialogTitle>
          <p className="text-muted-foreground text-center">Provide your location to serve you better</p>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-8 p-6">
          {/* Popular Cities */}
          <div>
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Popular Cities
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {popularCities.map((city) => (
                <Button
                  key={city.name}
                  variant="outline"
                  className="flex flex-col items-center gap-2 h-auto p-4 hover:border-primary hover:bg-primary/5"
                  onClick={() => handleCitySelect(city.name)}
                >
                  <city.icon className="h-8 w-8 text-primary" />
                  <span className="text-sm font-medium">{city.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Other Cities */}
          <div>
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Other Cities
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {otherCities.map((city) => (
                <Button
                  key={city}
                  variant="ghost"
                  className="justify-start text-left hover:bg-primary/5 hover:text-primary"
                  onClick={() => handleCitySelect(city)}
                >
                  {city}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
