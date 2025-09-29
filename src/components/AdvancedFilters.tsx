import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Filter, 
  SlidersHorizontal, 
  X, 
  Search,
  MapPin,
  Calendar,
  Users,
  Fuel,
  Star
} from 'lucide-react';

interface FilterState {
  priceRange: number[];
  categories: string[];
  features: string[];
  fuelType: string;
  passengers: string;
  transmission: string;
  rating: number;
  location: string;
  availability: string;
}

const AdvancedFilters = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [50, 500],
    categories: [],
    features: [],
    fuelType: '',
    passengers: '',
    transmission: '',
    rating: 0,
    location: '',
    availability: ''
  });

  const categories = [
    'Luxury Sedan',
    'Sports Car', 
    'Premium SUV',
    'Convertible',
    'Electric',
    'Hybrid'
  ];

  const features = [
    'GPS Navigation',
    'Heated Seats',
    'Sunroof',
    'Premium Audio',
    'Wireless Charging',
    'Apple CarPlay',
    'Android Auto',
    'Leather Interior',
    'Massage Seats',
    'Adaptive Cruise Control'
  ];

  const locations = [
    'New York, NY',
    'Los Angeles, CA',
    'Miami, FL',
    'San Francisco, CA',
    'Chicago, IL',
    'Las Vegas, NV',
    'Boston, MA',
    'Seattle, WA'
  ];

  const handleCategoryChange = (category: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      categories: checked 
        ? [...prev.categories, category]
        : prev.categories.filter(c => c !== category)
    }));
  };

  const handleFeatureChange = (feature: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      features: checked 
        ? [...prev.features, feature]
        : prev.features.filter(f => f !== feature)
    }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [50, 500],
      categories: [],
      features: [],
      fuelType: '',
      passengers: '',
      transmission: '',
      rating: 0,
      location: '',
      availability: ''
    });
  };

  const activeFiltersCount = 
    (filters.categories.length > 0 ? 1 : 0) +
    (filters.features.length > 0 ? 1 : 0) +
    (filters.fuelType ? 1 : 0) +
    (filters.passengers ? 1 : 0) +
    (filters.transmission ? 1 : 0) +
    (filters.rating > 0 ? 1 : 0) +
    (filters.location ? 1 : 0) +
    (filters.availability ? 1 : 0) +
    (filters.priceRange[0] !== 50 || filters.priceRange[1] !== 500 ? 1 : 0);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wider uppercase">
            Find Your Vehicle
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Advanced <span className="text-gradient">Search</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Use our advanced filters to find the perfect vehicle that matches your exact requirements
          </p>
        </div>

        {/* Quick Search Bar */}
        <Card className="card-premium mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Select onValueChange={(value) => setFilters(prev => ({ ...prev, location: value }))}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Pick-up Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Select onValueChange={(value) => setFilters(prev => ({ ...prev, availability: value }))}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Pick-up Date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="tomorrow">Tomorrow</SelectItem>
                    <SelectItem value="this-week">This Week</SelectItem>
                    <SelectItem value="next-week">Next Week</SelectItem>
                    <SelectItem value="custom">Custom Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Select onValueChange={(value) => setFilters(prev => ({ ...prev, passengers: value }))}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Passengers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2">2 Passengers</SelectItem>
                    <SelectItem value="4">4 Passengers</SelectItem>
                    <SelectItem value="5">5 Passengers</SelectItem>
                    <SelectItem value="7">7+ Passengers</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button variant="hero" className="w-full">
                <Search className="h-5 w-5 mr-2" />
                Search Vehicles
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Filters Toggle */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="outline"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center"
          >
            <SlidersHorizontal className="h-5 w-5 mr-2" />
            Advanced Filters
            {activeFiltersCount > 0 && (
              <Badge className="ml-2 bg-primary text-primary-foreground">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>

          {activeFiltersCount > 0 && (
            <Button variant="ghost" onClick={clearFilters}>
              <X className="h-4 w-4 mr-2" />
              Clear All Filters
            </Button>
          )}
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.categories.map((category) => (
              <Badge key={category} variant="secondary" className="px-3 py-1">
                {category}
                <button
                  onClick={() => handleCategoryChange(category, false)}
                  className="ml-2 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {filters.features.map((feature) => (
              <Badge key={feature} variant="secondary" className="px-3 py-1">
                {feature}
                <button
                  onClick={() => handleFeatureChange(feature, false)}
                  className="ml-2 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {filters.fuelType && (
              <Badge variant="secondary" className="px-3 py-1">
                {filters.fuelType}
                <button
                  onClick={() => setFilters(prev => ({ ...prev, fuelType: '' }))}
                  className="ml-2 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}

        {/* Advanced Filters Panel */}
        {isOpen && (
          <Card className="card-premium mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Advanced Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Price Range */}
                <div>
                  <h4 className="font-semibold mb-4">Price Range (per day)</h4>
                  <div className="px-2">
                    <Slider
                      value={filters.priceRange}
                      onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value }))}
                      max={500}
                      min={50}
                      step={10}
                      className="mb-4"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>${filters.priceRange[0]}</span>
                      <span>${filters.priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Vehicle Categories */}
                <div>
                  <h4 className="font-semibold mb-4">Vehicle Categories</h4>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={filters.categories.includes(category)}
                          onCheckedChange={(checked) => 
                            handleCategoryChange(category, checked as boolean)
                          }
                        />
                        <label htmlFor={category} className="text-sm">
                          {category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Vehicle Features */}
                <div>
                  <h4 className="font-semibold mb-4">Features</h4>
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    {features.map((feature) => (
                      <div key={feature} className="flex items-center space-x-2">
                        <Checkbox
                          id={feature}
                          checked={filters.features.includes(feature)}
                          onCheckedChange={(checked) => 
                            handleFeatureChange(feature, checked as boolean)
                          }
                        />
                        <label htmlFor={feature} className="text-sm">
                          {feature}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fuel Type */}
                <div>
                  <h4 className="font-semibold mb-4">Fuel Type</h4>
                  <Select onValueChange={(value) => setFilters(prev => ({ ...prev, fuelType: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select fuel type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gasoline">Gasoline</SelectItem>
                      <SelectItem value="electric">Electric</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                      <SelectItem value="diesel">Diesel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Transmission */}
                <div>
                  <h4 className="font-semibold mb-4">Transmission</h4>
                  <Select onValueChange={(value) => setFilters(prev => ({ ...prev, transmission: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select transmission" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="automatic">Automatic</SelectItem>
                      <SelectItem value="manual">Manual</SelectItem>
                      <SelectItem value="cvt">CVT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Minimum Rating */}
                <div>
                  <h4 className="font-semibold mb-4">Minimum Rating</h4>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setFilters(prev => ({ 
                          ...prev, 
                          rating: prev.rating === rating ? 0 : rating 
                        }))}
                        className="flex items-center"
                      >
                        <Star 
                          className={`h-6 w-6 ${
                            rating <= filters.rating 
                              ? 'text-primary fill-current' 
                              : 'text-muted-foreground'
                          }`} 
                        />
                      </button>
                    ))}
                    <span className="text-sm text-muted-foreground">
                      {filters.rating > 0 ? `${filters.rating}+ stars` : 'Any rating'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-8">
                <Button variant="outline" onClick={clearFilters}>
                  Clear All
                </Button>
                <Button variant="hero">
                  Apply Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};

export default AdvancedFilters;