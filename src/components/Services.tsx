import { Card, CardContent } from '@/components/ui/card';
import { Shield, Clock, MapPin, Headphones, Star, Wrench } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: "Full Insurance Coverage",
      description: "Comprehensive insurance included with every rental for complete peace of mind.",
      color: "text-blue-400",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support and roadside assistance whenever you need it.",
      color: "text-green-400",
    },
    {
      icon: MapPin,
      title: "GPS Navigation",
      description: "Premium GPS systems and navigation assistance for seamless travel experience.",
      color: "text-purple-400",
    },
    {
      icon: Headphones,
      title: "Concierge Service",
      description: "Personal concierge to handle special requests and custom travel arrangements.",
      color: "text-pink-400",
    },
    {
      icon: Star,
      title: "Premium Maintenance",
      description: "All vehicles undergo rigorous maintenance checks for optimal performance.",
      color: "text-yellow-400",
    },
    {
      icon: Wrench,
      title: "On-Demand Service",
      description: "Vehicle delivery and pickup service available at your preferred location.",
      color: "text-orange-400",
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wider uppercase">
            Our Services
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Premium <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            We go beyond car rental to provide a complete luxury experience with world-class service
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card
                key={index}
                className="group card-premium hover:scale-105 transition-all duration-500 hover:shadow-glow"
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary/10 group-hover:bg-gradient-primary/20 transition-colors duration-300">
                      <IconComponent className={`h-8 w-8 ${service.color} group-hover:scale-110 transition-transform duration-300`} />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-foreground/70 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "99%", label: "Customer Satisfaction" },
            { number: "24/7", label: "Support Available" },
            { number: "500+", label: "Vehicles Available" },
            { number: "50k+", label: "Miles Driven" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-foreground/60 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;