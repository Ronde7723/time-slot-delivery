import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp, Users, Leaf } from "lucide-react";

interface TimeSlotCardProps {
  timeRange: string;
  confidence: number;
  trafficLevel: "low" | "medium" | "high";
  agentCapacity: number;
  nearbyDeliveries: number;
  isRecommended?: boolean;
  onSelect?: () => void;
}

export function TimeSlotCard({
  timeRange,
  confidence,
  trafficLevel,
  agentCapacity,
  nearbyDeliveries,
  isRecommended = false,
  onSelect
}: TimeSlotCardProps) {
  const trafficColors = {
    low: "text-chart-2",
    medium: "text-chart-3",
    high: "text-destructive"
  };

  return (
    <Card className={`hover-elevate ${isRecommended ? "border-primary shadow-lg" : ""}`} data-testid="card-timeslot">
      <CardContent className="p-6">
        {isRecommended && (
          <Badge className="mb-4 gap-1.5">
            <TrendingUp className="h-3 w-3" />
            AI Recommended
          </Badge>
        )}
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{timeRange}</p>
                <p className="text-sm text-muted-foreground">{confidence}% match</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <div className={`h-2 w-2 rounded-full ${trafficLevel === "low" ? "bg-chart-2" : trafficLevel === "medium" ? "bg-chart-3" : "bg-destructive"}`} />
              <span className="text-muted-foreground capitalize">{trafficLevel} traffic</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{agentCapacity} slots left</span>
            </div>
          </div>

          {nearbyDeliveries > 0 && (
            <Badge variant="outline" className="gap-1.5">
              <Leaf className="h-3 w-3 text-chart-2" />
              {nearbyDeliveries} nearby deliveries (Eco-friendly)
            </Badge>
          )}

          <Button 
            className="w-full" 
            variant={isRecommended ? "default" : "outline"}
            onClick={onSelect}
            data-testid="button-select-slot"
          >
            Select This Slot
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
