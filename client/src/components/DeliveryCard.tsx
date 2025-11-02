import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, MapPin, Calendar, Clock } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

interface DeliveryCardProps {
  id: string;
  recipientName: string;
  deliveryAddress: string;
  scheduledDate: string;
  timeSlot: string;
  status: "pending" | "confirmed" | "in_transit" | "delivered" | "failed";
  packageType?: string;
}

export function DeliveryCard({
  id,
  recipientName,
  deliveryAddress,
  scheduledDate,
  timeSlot,
  status,
  packageType = "Standard Package"
}: DeliveryCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-delivery-${id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold">{packageType}</p>
            <p className="text-sm text-muted-foreground">To: {recipientName}</p>
          </div>
        </div>
        <StatusBadge status={status} />
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
          <p className="text-sm">{deliveryAddress}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm">{scheduledDate}</p>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm">{timeSlot}</p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="gap-2 flex-wrap">
        <Button variant="outline" className="flex-1" data-testid={`button-track-${id}`}>
          Track
        </Button>
        <Button variant="outline" className="flex-1" data-testid={`button-reschedule-${id}`}>
          Reschedule
        </Button>
      </CardFooter>
    </Card>
  );
}
