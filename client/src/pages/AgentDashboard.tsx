import { Navbar } from "@/components/Navbar";
import { MapPicker } from "@/components/MapPicker";
import { DeliveryCard } from "@/components/DeliveryCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Route, Clock, Leaf, TrendingUp } from "lucide-react";

export default function AgentDashboard() {
  const todaysDeliveries = [
    {
      id: "1",
      recipientName: "Alice Brown",
      deliveryAddress: "321 Market St, San Francisco, CA 94102",
      scheduledDate: "Today",
      timeSlot: "9:00-9:30 AM",
      status: "confirmed" as const,
      packageType: "Express"
    },
    {
      id: "2",
      recipientName: "Bob Wilson",
      deliveryAddress: "654 Mission St, San Francisco, CA 94105",
      scheduledDate: "Today",
      timeSlot: "10:00-10:30 AM",
      status: "confirmed" as const,
      packageType: "Standard"
    },
    {
      id: "3",
      recipientName: "Carol Davis",
      deliveryAddress: "987 Howard St, San Francisco, CA 94103",
      scheduledDate: "Today",
      timeSlot: "11:00-11:30 AM",
      status: "confirmed" as const,
      packageType: "Standard"
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold font-serif mb-2">Agent Dashboard</h1>
              <p className="text-muted-foreground">Manage your delivery route and schedule</p>
            </div>
            <Badge className="gap-1.5 h-8">
              <div className="h-2 w-2 bg-chart-2 rounded-full animate-pulse" />
              Active
            </Badge>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Route Map</CardTitle>
                </CardHeader>
                <CardContent>
                  <MapPicker
                    initialLat={37.7749}
                    initialLng={-122.4194}
                    height="500px"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Today's Deliveries ({todaysDeliveries.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {todaysDeliveries.map((delivery, index) => (
                    <div key={delivery.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                          {index + 1}
                        </div>
                        {index < todaysDeliveries.length - 1 && (
                          <div className="w-0.5 h-full bg-border my-2" />
                        )}
                      </div>
                      <div className="flex-1">
                        <DeliveryCard {...delivery} />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Route Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Route className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Total Distance</span>
                    </div>
                    <span className="font-semibold">12.4 km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Est. Time</span>
                    </div>
                    <span className="font-semibold">2h 30m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-chart-2" />
                      <span className="text-sm">CO₂ Saved</span>
                    </div>
                    <span className="font-semibold text-chart-2">2.1 kg</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-chart-2" />
                      <span className="text-sm">On-Time Rate</span>
                    </div>
                    <span className="font-semibold text-chart-2">98%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Deliveries Today</span>
                    <span className="font-semibold">{todaysDeliveries.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">This Week</span>
                    <span className="font-semibold">42</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Customer Rating</span>
                    <span className="font-semibold">4.9/5.0</span>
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
