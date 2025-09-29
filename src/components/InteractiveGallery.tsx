import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  X, 
  Play, 
  Download,
  Share2,
  Heart,
  Camera,
  Video,
  Grid3X3
} from 'lucide-react';
import sedanImage from '@/assets/sedan-car.jpg';
import suvImage from '@/assets/suv-car.jpg';
import convertibleImage from '@/assets/convertible-car.jpg';
import heroCarImage from '@/assets/hero-car.jpg';

const InteractiveGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const [favorites, setFavorites] = useState<number[]>([]);

  const galleryItems = [
    {
      id: 1,
      src: sedanImage,
      alt: 'Mercedes-Benz S-Class Interior',
      category: 'luxury',
      type: 'image',
      title: 'Mercedes-Benz S-Class',
      description: 'Luxurious leather interior with premium amenities',
      tags: ['Interior', 'Luxury', 'Sedan']
    },
    {
      id: 2,
      src: suvImage,
      alt: 'BMW X7 Exterior',
      category: 'suv',
      type: 'image',
      title: 'BMW X7',
      description: 'Commanding presence with sophisticated design',
      tags: ['Exterior', 'Premium', 'SUV']
    },
    {
      id: 3,
      src: convertibleImage,
      alt: 'Porsche 911 Convertible',
      category: 'sports',
      type: 'image',
      title: 'Porsche 911 Convertible',
      description: 'Iconic sports car with open-top driving experience',
      tags: ['Sports', 'Convertible', 'Performance']
    },
    {
      id: 4,
      src: heroCarImage,
      alt: 'Luxury Car Collection',
      category: 'luxury',
      type: 'image',
      title: 'Premium Fleet',
      description: 'Our curated collection of luxury vehicles',
      tags: ['Fleet', 'Collection', 'Luxury']
    },
    {
      id: 5,
      src: sedanImage,
      alt: 'Mercedes-Benz Dashboard',
      category: 'luxury',
      type: 'video',
      title: 'Advanced Technology',
      description: 'State-of-the-art infotainment system',
      tags: ['Technology', 'Dashboard', 'Innovation']
    },
    {
      id: 6,
      src: suvImage,
      alt: 'BMW X7 Night Drive',
      category: 'suv',
      type: 'video',
      title: 'Night Driving',
      description: 'Illuminated by premium LED lighting',
      tags: ['Night', 'Lighting', 'Atmosphere']
    }
  ];

  const categories = [
    { id: 'all', label: 'All Photos', count: galleryItems.length },
    { id: 'luxury', label: 'Luxury', count: galleryItems.filter(item => item.category === 'luxury').length },
    { id: 'sports', label: 'Sports Cars', count: galleryItems.filter(item => item.category === 'sports').length },
    { id: 'suv', label: 'SUVs', count: galleryItems.filter(item => item.category === 'suv').length }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setIsLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const toggleFavorite = (itemId: number) => {
    setFavorites(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const currentItem = filteredItems[currentImageIndex];

  return (
    <section className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wider uppercase">
            Vehicle Gallery
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Explore Our <span className="text-gradient">Collection</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Browse through our extensive gallery showcasing the finest details of our premium vehicle fleet
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="transition-all duration-300"
              >
                {category.label}
                <Badge variant="secondary" className="ml-2">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'carousel' ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode('carousel')}
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Gallery Grid */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <Card 
                key={item.id} 
                className="group cursor-pointer card-premium overflow-hidden hover-scale"
                onClick={() => openLightbox(index)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white p-4">
                      <ZoomIn className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm font-medium">View Details</p>
                    </div>
                  </div>

                  {/* Media Type Badge */}
                  <Badge className="absolute top-3 left-3">
                    {item.type === 'video' ? (
                      <><Video className="h-3 w-3 mr-1" /> Video</>
                    ) : (
                      <><Camera className="h-3 w-3 mr-1" /> Photo</>
                    )}
                  </Badge>

                  {/* Favorite Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 text-white hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item.id);
                    }}
                  >
                    <Heart 
                      className={`h-5 w-5 ${
                        favorites.includes(item.id) ? 'fill-red-400 text-red-400' : ''
                      }`} 
                    />
                  </Button>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Carousel View */}
        {viewMode === 'carousel' && (
          <div className="relative">
            <Card className="card-premium overflow-hidden">
              <div className="relative h-96 md:h-[500px]">
                <img
                  src={filteredItems[currentImageIndex]?.src}
                  alt={filteredItems[currentImageIndex]?.alt}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 glass"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 glass"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>

                {/* Controls */}
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => openLightbox(currentImageIndex)}
                    className="glass"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {filteredItems[currentImageIndex]?.title}
                    </h3>
                    <p className="text-muted-foreground mb-3">
                      {filteredItems[currentImageIndex]?.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {filteredItems[currentImageIndex]?.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Thumbnails */}
            <div className="flex justify-center mt-6 space-x-2 overflow-x-auto pb-2">
              {filteredItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex 
                      ? 'border-primary scale-110' 
                      : 'border-transparent hover:border-primary/50'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Lightbox Modal */}
        <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
          <DialogContent className="max-w-6xl h-[90vh] p-0 bg-black/95 border-none">
            <DialogHeader className="absolute top-4 left-4 z-10">
              <DialogTitle className="text-white">
                {currentItem?.title}
              </DialogTitle>
            </DialogHeader>

            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Image */}
            <div className="relative h-full flex items-center justify-center">
              <img
                src={currentItem?.src}
                alt={currentItem?.alt}
                className="max-w-full max-h-full object-contain"
              />

              {/* Navigation */}
              <Button
                variant="ghost"
                size="icon"
                onClick={prevImage}
                className="absolute left-4 text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={nextImage}
                className="absolute right-4 text-white hover:bg-white/20"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>

              {/* Action Buttons */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                <Button variant="outline" size="sm" className="glass text-white border-white/20">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm" className="glass text-white border-white/20">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="glass text-white border-white/20"
                  onClick={() => toggleFavorite(currentItem?.id || 0)}
                >
                  <Heart 
                    className={`h-4 w-4 mr-2 ${
                      favorites.includes(currentItem?.id || 0) ? 'fill-red-400 text-red-400' : ''
                    }`} 
                  />
                  Favorite
                </Button>
              </div>
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-4 right-4 text-white text-sm bg-black/50 px-3 py-1 rounded">
              {currentImageIndex + 1} / {filteredItems.length}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default InteractiveGallery;