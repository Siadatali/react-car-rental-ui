import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Users, Fuel, Settings, ArrowRight } from 'lucide-react';
import sedanImage from '@/assets/sedan-car.jpg';
import suvImage from '@/assets/suv-car.jpg';
import convertibleImage from '@/assets/convertible-car.jpg';

const FeaturedCars = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cars = [
    {
      id: 1,
      name: "Mercedes-Benz S-Class",
      category: "Luxury Sedan",
      image: sedanImage,
      price: 150,
      rating: 4.9,
      features: {
        passengers: 5,
        fuel: "Hybrid",
        transmission: "Automatic",
      },
      popular: true,
    },
    {
      id: 2,
      name: "BMW X7",
      category: "Premium SUV",
      image: suvImage,
      price: 180,
      rating: 4.8,
      features: {
        passengers: 7,
        fuel: "Gasoline",
        transmission: "Automatic",
      },
      popular: false,
    },
    {
      id: 3,
      name: "Porsche 911 Convertible",
      category: "Sports Car",
      image: convertibleImage,
      price: 250,
      rating: 5.0,
      features: {
        passengers: 2,
        fuel: "Gasoline",
        transmission: "Manual",
      },
      popular: true,
    },
  ];

  const categories = ["All", "Luxury", "Sports", "SUV", "Sedan"];
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section id="fleet" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wider uppercase">
            Our Fleet
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Featured <span className="text-gradient">Vehicles</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Choose from our premium collection of luxury vehicles, each maintained to the highest standards
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="transition-all duration-300"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car, index) => (
            <Card
              key={car.id}
              className={`group cursor-pointer card-premium overflow-hidden transition-all duration-500 hover:scale-105 ${
                hoveredCard === index ? 'shadow-glow' : 'hover:shadow-premium'
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative overflow-hidden">
                {car.popular && (
                  <Badge className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground">
                    Popular
                  </Badge>
                )}
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {car.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-primary fill-current" />
                    <span className="text-sm font-medium">{car.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {car.name}
                </h3>
                
                {/* Features */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{car.features.passengers}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Fuel className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{car.features.fuel}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Settings className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{car.features.transmission}</span>
                  </div>
                </div>
                
                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-primary">${car.price}</span>
                    <span className="text-sm text-muted-foreground">/day</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="group/btn opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View All Vehicles
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;