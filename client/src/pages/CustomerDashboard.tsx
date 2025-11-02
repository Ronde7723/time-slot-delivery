import { Navbar } from "@/components/Navbar";
import { DeliveryCard } from "@/components/DeliveryCard";
import { Timeline } from "@/components/Timeline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Settings, History, Plus } from "lucide-react";

export default function CustomerDashboard() {
  const upcomingDeliveries = [
    {
      id: "1",
      recipientName: "Sarah Johnson",
      deliveryAddress: "456 Oak Ave, San Francisco, CA 94110",
      scheduledDate: "Nov 3, 2025",
      timeSlot: "7:00-7:30 PM",
      status: "confirmed" as const,
      packageType: "Express Package"
    },
    {
      id: "2",
      recipientName: "Mike Chen",
      deliveryAddress: "789 Pine St, Oakland, CA 94607",
      scheduledDate: "Nov 4, 2025",
      timeSlot: "2:00-2:30 PM",
      status: "in_transit" as const,
      packageType: "Standard Package"
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-serif mb-2">My Deliveries</h1>
            <p className="text-muted-foreground">Track and manage your delivery schedule</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Deliveries</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingDeliveries.map((delivery) => (
                    <DeliveryCard key={delivery.id} {...delivery} />
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Delivery Status</CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <Timeline
                    steps={[
                      { label: "Order Placed", completed: true },
                      { label: "Confirmed", completed: true },
                      { label: "In Transit", completed: true, active: true },
                      { label: "Out for Delivery", completed: false },
                      { label: "Delivered", completed: false }
                    ]}
                  />
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start gap-2" data-testid="button-schedule-new">
                    <Plus className="h-4 w-4" />
                    Schedule New Delivery
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-preferences">
                    <Settings className="h-4 w-4" />
                    Update Preferences
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-history">
                    <History className="h-4 w-4" />
                    View History
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Total Deliveries</span>
                    </div>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-chart-2" />
                      <span className="text-sm">On-Time Rate</span>
                    </div>
                    <span className="font-semibold text-chart-2">96%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-primary" />
                      <span className="text-sm">Upcoming</span>
                    </div>
                    <span className="font-semibold">{upcomingDeliveries.length}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
