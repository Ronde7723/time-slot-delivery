import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, Truck, XCircle, Package } from "lucide-react";

type Status = "pending" | "confirmed" | "in_transit" | "delivered" | "failed";

interface StatusBadgeProps {
  status: Status;
}

const statusConfig = {
  pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-muted text-muted-foreground"
  },
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
    className: "bg-primary/10 text-primary border-primary/20"
  },
  in_transit: {
    label: "In Transit",
    icon: Truck,
    className: "bg-chart-1/10 text-chart-1 border-chart-1/20"
  },
  delivered: {
    label: "Delivered",
    icon: Package,
    className: "bg-chart-2/10 text-chart-2 border-chart-2/20"
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    className: "bg-destructive/10 text-destructive border-destructive/20"
  }
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge className={`gap-1.5 ${config.className}`} data-testid={`badge-status-${status}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
