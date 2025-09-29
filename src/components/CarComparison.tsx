import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Car, 
  Users, 
  Fuel, 
  Settings, 
  Star, 
  CheckCircle, 
  XCircle,
  Zap,
  Shield,
  Calendar
} from 'lucide-react';
import sedanImage from '@/assets/sedan-car.jpg';
import suvImage from '@/assets/suv-car.jpg';
import convertibleImage from '@/assets/convertible-car.jpg';

const CarComparison = () => {
  const [selectedCars, setSelectedCars] = useState<number[]>([1, 2]);

  const cars = [
    {
      id: 1,
      name: "Mercedes-Benz S-Class",
      category: "Luxury Sedan",
      image: sedanImage,
      price: 150,
      rating: 4.9,
      specs: {
        engine: "3.0L V6 Turbo",
        horsepower: 429,
        acceleration: "4.4s",
        topSpeed: "155 mph",
        fuelEconomy: "28 mpg",
        passengers: 5,
        luggage: "16.3 cu ft",
        transmission: "9-Speed Automatic"
      },
      features: {
        safety: ["Adaptive Cruise Control", "Lane Keep Assist", "Automatic Emergency Braking"],
        comfort: ["Heated/Cooled Seats", "Panoramic Sunroof", "Premium Audio"],
        technology: ["12.8\" Display", "Wireless Charging", "Voice Control"]
      },
      included: ["Full Insurance", "24/7 Support", "GPS Navigation", "Fuel Service"]
    },
    {
      id: 2,
      name: "BMW X7",
      category: "Premium SUV", 
      image: suvImage,
      price: 180,
      rating: 4.8,
      specs: {
        engine: "4.4L V8 Twin-Turbo",
        horsepower: 523,
        acceleration: "4.1s",
        topSpeed: "155 mph",
        fuelEconomy: "21 mpg",
        passengers: 7,
        luggage: "84.7 cu ft",
        transmission: "8-Speed Automatic"
      },
      features: {
        safety: ["Active Protection", "Parking Assistant", "Surround View"],
        comfort: ["Massage Seats", "4-Zone Climate", "Ambient Lighting"],
        technology: ["12.3\" Display", "Gesture Control", "Head-Up Display"]
      },
      included: ["Full Insurance", "24/7 Support", "GPS Navigation", "Child Seats"]
    },
    {
      id: 3,
      name: "Porsche 911 Convertible",
      category: "Sports Car",
      image: convertibleImage,
      price: 250,
      rating: 5.0,
      specs: {
        engine: "3.0L Twin-Turbo",
        horsepower: 443,
        acceleration: "3.5s",
        topSpeed: "191 mph",
        fuelEconomy: "22 mpg",
        passengers: 2,
        luggage: "4.6 cu ft",
        transmission: "7-Speed Manual"
      },
      features: {
        safety: ["Porsche Stability", "Sport Chrono", "PASM Suspension"],
        comfort: ["Sport Seats Plus", "Wind Deflector", "Premium Audio"],
        technology: ["10.9\" Display", "Track Precision", "Connect Plus"]
      },
      included: ["Full Insurance", "24/7 Support", "Track Day Access", "Concierge"]
    }
  ];

  const allCars = cars;

  const toggleCarSelection = (carId: number) => {
    if (selectedCars.includes(carId)) {
      if (selectedCars.length > 1) {
        setSelectedCars(selectedCars.filter(id => id !== carId));
      }
    } else if (selectedCars.length < 3) {
      setSelectedCars([...selectedCars, carId]);
    }
  };

  const selectedCarData = selectedCars.map(id => cars.find(car => car.id === id)!);

  return (
    <section className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wider uppercase">
            Compare Vehicles
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Find Your <span className="text-gradient">Perfect Match</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Compare specifications, features, and pricing to make the best choice for your needs
          </p>
        </div>

        {/* Car Selection */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Select cars to compare (up to 3):</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {allCars.map((car) => (
              <Button
                key={car.id}
                variant={selectedCars.includes(car.id) ? "default" : "outline"}
                onClick={() => toggleCarSelection(car.id)}
                className="h-auto p-4 justify-start"
                disabled={!selectedCars.includes(car.id) && selectedCars.length >= 3}
              >
                <Car className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-medium">{car.name}</div>
                  <div className="text-sm opacity-70">${car.price}/day</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="specs">Specifications</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedCarData.map((car) => (
                <Card key={car.id} className="card-premium">
                  <div className="relative overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-primary">
                      ${car.price}/day
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{car.name}</CardTitle>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{car.category}</Badge>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-primary fill-current" />
                        <span className="ml-1 text-sm">{car.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                        {car.specs.passengers} seats
                      </div>
                      <div className="flex items-center">
                        <Fuel className="h-4 w-4 mr-2 text-muted-foreground" />
                        {car.specs.fuelEconomy}
                      </div>
                      <div className="flex items-center">
                        <Zap className="h-4 w-4 mr-2 text-muted-foreground" />
                        {car.specs.horsepower} HP
                      </div>
                      <div className="flex items-center">
                        <Settings className="h-4 w-4 mr-2 text-muted-foreground" />
                        {car.specs.transmission}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="specs">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Performance Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 font-medium">Specification</th>
                        {selectedCarData.map((car) => (
                          <th key={car.id} className="text-center py-3 font-medium min-w-[150px]">
                            {car.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {Object.keys(selectedCarData[0].specs).map((spec) => (
                        <tr key={spec}>
                          <td className="py-3 font-medium capitalize">
                            {spec.replace(/([A-Z])/g, ' $1').trim()}
                          </td>
                          {selectedCarData.map((car) => (
                            <td key={car.id} className="py-3 text-center">
                              {car.specs[spec as keyof typeof car.specs]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features">
            <div className="space-y-6">
              {['safety', 'comfort', 'technology'].map((category) => (
                <Card key={category} className="card-premium">
                  <CardHeader>
                    <CardTitle className="capitalize flex items-center">
                      {category === 'safety' && <Shield className="h-5 w-5 mr-2" />}
                      {category === 'comfort' && <Users className="h-5 w-5 mr-2" />}
                      {category === 'technology' && <Zap className="h-5 w-5 mr-2" />}
                      {category} Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {selectedCarData.map((car) => (
                        <div key={car.id}>
                          <h4 className="font-medium mb-3">{car.name}</h4>
                          <div className="space-y-2">
                            {car.features[category as keyof typeof car.features].map((feature, index) => (
                              <div key={index} className="flex items-center text-sm">
                                <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pricing">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {selectedCarData.map((car) => (
                <Card key={car.id} className="card-premium">
                  <CardHeader>
                    <CardTitle>{car.name}</CardTitle>
                    <div className="text-3xl font-bold text-primary">
                      ${car.price}<span className="text-lg text-muted-foreground">/day</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <h4 className="font-medium">Included Services:</h4>
                      {car.included.map((service, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                          {service}
                        </div>
                      ))}
                      <Button className="w-full mt-6" variant="hero">
                        Book {car.name}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default CarComparison;