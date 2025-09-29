import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Star } from 'lucide-react';
import heroCarImage from '@/assets/hero-car.jpg';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Premium Car Rental",
      subtitle: "Experience Luxury",
      description: "Drive the finest vehicles with our premium rental service. From luxury sedans to exotic sports cars.",
    },
    {
      title: "Unmatched Fleet",
      subtitle: "Choose Excellence",
      description: "Our diverse collection of high-end vehicles ensures you'll find the perfect car for any occasion.",
    },
    {
      title: "Seamless Experience",
      subtitle: "Book with Confidence",
      description: "Simple booking, transparent pricing, and exceptional service. Your journey begins here.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-dark opacity-90 z-10" />
        <img
          src={heroCarImage}
          alt="Luxury Car"
          className="w-full h-full object-cover parallax"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-left">
            <div className="animate-fade-in">
              <p className="text-primary font-semibold mb-4 tracking-wider uppercase">
                {slides[currentSlide].subtitle}
              </p>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="text-gradient">
                  {slides[currentSlide].title}
                </span>
              </h1>
              <p className="text-xl text-foreground/80 mb-8 leading-relaxed max-w-lg">
                {slides[currentSlide].description}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-in-left">
              <Button variant="hero" size="lg" className="group">
                Book Your Ride
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="glass" size="lg" className="group">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 animate-slide-in-right">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-foreground/60">Premium Cars</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50k+</div>
                <div className="text-sm text-foreground/60">Happy Customers</div>
              </div>
              <div className="flex items-center">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-primary fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-foreground/60">4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* Floating Car Animation */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="float">
                <div className="w-96 h-96 bg-gradient-primary rounded-full opacity-20 blur-3xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-primary scale-125' : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse-glow" />
        </div>
      </div>
    </section>
  );
};

export default Hero;