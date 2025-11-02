import { Card, CardContent } from "@/components/ui/card";
import { Brain, MapPin, Route, Leaf, MessageCircle, Clock } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Scheduling",
    description: "Our intelligent algorithm learns your patterns and predicts optimal delivery windows with 95% accuracy."
  },
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    description: "Track your delivery in real-time with live updates and precise ETA calculations based on traffic."
  },
  {
    icon: Route,
    title: "Smart Route Optimization",
    description: "Optimized delivery routes reduce travel time and ensure your package arrives faster."
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Clustering",
    description: "We group nearby deliveries to reduce carbon emissions and support sustainable practices."
  },
  {
    icon: MessageCircle,
    title: "24/7 AI Assistant",
    description: "Chat with our AI assistant anytime to schedule, reschedule, or get updates on your deliveries."
  },
  {
    icon: Clock,
    title: "Flexible Time Windows",
    description: "Choose from customized 30-minute delivery slots that fit perfectly into your daily routine."
  }
];

export function FeaturesGrid() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
            Why Choose SmartSlot?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Advanced technology meets exceptional service to deliver packages when and where you need them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
