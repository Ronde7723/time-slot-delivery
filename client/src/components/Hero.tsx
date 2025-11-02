import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_delivery_handoff_scene_908609b9.png";

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge className="gap-1.5" data-testid="badge-hero-label">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Scheduling
            </Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight">
              Never Miss a
              <span className="text-primary"> Delivery</span> Again
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Our AI predicts the perfect delivery time based on your schedule, traffic patterns, and preferences. Reduce missed deliveries by 30% and enjoy seamless scheduling.
            </p>
            
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span>10,000+ users</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                <span>95% on-time rate</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="h-12 px-8" data-testid="button-get-started">
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8" data-testid="button-see-how-it-works">
                See How It Works
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Delivery person handing package to customer"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card border rounded-xl p-4 shadow-lg hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">30% Reduction</p>
                  <p className="text-sm text-muted-foreground">in missed deliveries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
