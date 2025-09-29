import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  CheckCircle, 
  Star, 
  Crown, 
  Zap, 
  Shield,
  Clock,
  Users,
  MapPin,
  Phone,
  Car
} from 'lucide-react';

const PricingTiers = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const tiers = [
    {
      id: 'essential',
      name: 'Essential',
      description: 'Perfect for occasional luxury drives',
      icon: Car,
      color: 'text-blue-400',
      popular: false,
      pricing: {
        daily: 150,
        weekly: 900,
        monthly: 3500,
        discount: isAnnual ? 15 : 0
      },
      features: [
        'Basic luxury vehicles',
        'Standard insurance',
        'GPS navigation',
        'Basic support',
        'City locations only',
        'Standard cleaning'
      ],
      included: [
        'Fuel service',
        'Basic maintenance',
        '24/7 roadside assistance'
      ],
      limits: {
        mileage: '200 miles/day',
        locations: '5 cities',
        support: 'Business hours'
      }
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'The perfect balance of luxury and value',
      icon: Star,
      color: 'text-yellow-400',
      popular: true,
      pricing: {
        daily: 250,
        weekly: 1500,
        monthly: 6000,
        discount: isAnnual ? 20 : 0
      },
      features: [
        'Premium luxury vehicles',
        'Comprehensive insurance',
        'Premium GPS & entertainment',
        'Priority support',
        'Major city locations',
        'Premium detailing',
        'Concierge service',
        'Airport delivery'
      ],
      included: [
        'Full fuel service',
        'Premium maintenance',
        '24/7 premium support',
        'Complimentary upgrades'
      ],
      limits: {
        mileage: 'Unlimited',
        locations: '25+ cities',
        support: '24/7 priority'
      }
    },
    {
      id: 'platinum',
      name: 'Platinum',
      description: 'Ultimate luxury experience with exclusive benefits',
      icon: Crown,
      color: 'text-purple-400',
      popular: false,
      pricing: {
        daily: 400,
        weekly: 2500,
        monthly: 10000,
        discount: isAnnual ? 25 : 0
      },
      features: [
        'Exotic & ultra-luxury vehicles',
        'Platinum insurance coverage',
        'Advanced tech package',
        'White-glove service',
        'Global locations',
        'Luxury detailing',
        'Personal concierge',
        'Private jet coordination',
        'VIP lounge access',
        'Custom experiences'
      ],
      included: [
        'Everything included',
        'Personal driver option',
        'Exclusive events access',
        'Lifestyle management'
      ],
      limits: {
        mileage: 'Unlimited worldwide',
        locations: 'Global network',
        support: 'Dedicated manager'
      }
    }
  ];

  const calculatePrice = (tier: typeof tiers[0]) => {
    const basePrice = tier.pricing.monthly;
    const discountedPrice = basePrice * (1 - tier.pricing.discount / 100);
    return isAnnual ? discountedPrice * 12 : basePrice;
  };

  const addOns = [
    {
      name: 'Professional Driver',
      price: 50,
      description: 'Experienced chauffeur service',
      icon: Users
    },
    {
      name: 'Extended Insurance',
      price: 25,
      description: 'Zero deductible coverage',
      icon: Shield
    },
    {
      name: 'Express Delivery',
      price: 35,
      description: 'Vehicle delivered in 30 minutes',
      icon: Zap
    },
    {
      name: 'Track Day Package',
      price: 200,
      description: 'Professional track experience',
      icon: Clock
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wider uppercase">
            Pricing Plans
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Choose Your <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto mb-8">
            Flexible pricing options designed to match your lifestyle and driving needs
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm ${!isAnnual ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-primary"
            />
            <span className={`text-sm ${isAnnual ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
              Annual
            </span>
            {isAnnual && (
              <Badge className="bg-green-600 text-white">
                Save up to 25%
              </Badge>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {tiers.map((tier) => {
            const IconComponent = tier.icon;
            const finalPrice = calculatePrice(tier);
            
            return (
              <Card
                key={tier.id}
                className={`relative card-premium transition-all duration-500 hover:scale-105 ${
                  tier.popular 
                    ? 'border-primary shadow-glow scale-105' 
                    : 'hover:shadow-premium'
                }`}
              >
                {tier.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-1">
                    Most Popular
                  </Badge>
                )}

                <CardHeader className="text-center pb-6">
                  <div className="mb-4">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary/10 mb-4`}>
                      <IconComponent className={`h-8 w-8 ${tier.color}`} />
                    </div>
                    <CardTitle className="text-2xl font-bold mb-2">
                      {tier.name}
                    </CardTitle>
                    <p className="text-muted-foreground">
                      {tier.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary">
                      ${isAnnual ? Math.round(finalPrice / 12) : tier.pricing.monthly}
                      <span className="text-lg text-muted-foreground font-normal">
                        /month
                      </span>
                    </div>
                    
                    {tier.pricing.discount > 0 && isAnnual && (
                      <div className="text-sm text-muted-foreground line-through">
                        ${tier.pricing.monthly}/month
                      </div>
                    )}

                    <div className="text-sm text-muted-foreground">
                      Daily rate starts from ${tier.pricing.daily}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Features */}
                  <div>
                    <h4 className="font-semibold mb-3">Features Included:</h4>
                    <div className="space-y-2">
                      {tier.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Limits */}
                  <div className="space-y-2 pt-4 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Daily Mileage:</span>
                      <span>{tier.limits.mileage}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Locations:</span>
                      <span>{tier.limits.locations}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Support:</span>
                      <span>{tier.limits.support}</span>
                    </div>
                  </div>

                  <Button 
                    variant={tier.popular ? "hero" : "outline"} 
                    className="w-full"
                    size="lg"
                  >
                    {tier.popular ? 'Get Started' : 'Choose Plan'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Add-ons Section */}
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Optional Add-ons
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Enhance your experience with our premium services
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {addOns.map((addon) => {
                const IconComponent = addon.icon;
                return (
                  <div key={addon.name} className="text-center p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-1">{addon.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {addon.description}
                    </p>
                    <div className="text-lg font-bold text-primary">
                      +${addon.price}/day
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Need a custom package?
          </h3>
          <p className="text-muted-foreground mb-6">
            Our team can create a personalized plan that fits your unique requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg">
              <Phone className="h-5 w-5 mr-2" />
              Call Sales Team
            </Button>
            <Button variant="hero" size="lg">
              <MapPin className="h-5 w-5 mr-2" />
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingTiers;