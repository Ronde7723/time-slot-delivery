import { Navbar } from "@/components/Navbar";
import { MapPicker } from "@/components/MapPicker";
import { TimeSlotCard } from "@/components/TimeSlotCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function ScheduleDelivery() {
  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const recommendedSlots = [
    {
      timeRange: "7:00-7:30 PM",
      confidence: 95,
      trafficLevel: "low" as const,
      agentCapacity: 8,
      nearbyDeliveries: 3,
      isRecommended: true
    },
    {
      timeRange: "6:30-7:00 PM",
      confidence: 88,
      trafficLevel: "medium" as const,
      agentCapacity: 5,
      nearbyDeliveries: 2,
      isRecommended: false
    },
    {
      timeRange: "8:00-8:30 PM",
      confidence: 82,
      trafficLevel: "low" as const,
      agentCapacity: 10,
      nearbyDeliveries: 1,
      isRecommended: false
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-serif mb-2">Schedule a Delivery</h1>
            <p className="text-muted-foreground">Let our AI find the perfect delivery time for you</p>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Package Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="recipient-name">Recipient Name</Label>
                      <Input id="recipient-name" placeholder="John Doe" data-testid="input-recipient-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recipient-phone">Phone Number</Label>
                      <Input id="recipient-phone" placeholder="+1 (555) 000-0000" data-testid="input-recipient-phone" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="package-type">Package Type</Label>
                    <Select>
                      <SelectTrigger data-testid="select-package-type">
                        <SelectValue placeholder="Select package type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="express">Express</SelectItem>
                        <SelectItem value="economy">Economy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="weight">Weight (kg)</Label>
                      <Input id="weight" type="number" placeholder="5.0" data-testid="input-weight" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="urgency">Urgency</Label>
                      <Select>
                        <SelectTrigger data-testid="select-urgency">
                          <SelectValue placeholder="Standard" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="express">Express</SelectItem>
                          <SelectItem value="standard">Standard</SelectItem>
                          <SelectItem value="economy">Economy</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="special-instructions">Special Instructions</Label>
                    <Textarea
                      id="special-instructions"
                      placeholder="Leave at door, ring doorbell, etc."
                      data-testid="textarea-instructions"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Delivery Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <MapPicker
                    onLocationSelect={(lat, lng) => console.log("Location:", lat, lng)}
                    height="400px"
                  />
                </CardContent>
              </Card>

              <Button className="w-full" size="lg" onClick={() => setStep(2)} data-testid="button-continue">
                Continue to Slot Selection
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <CardTitle>AI-Recommended Time Slots</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Based on your preferences, traffic patterns, and nearby deliveries
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recommendedSlots.map((slot, index) => (
                    <TimeSlotCard
                      key={index}
                      {...slot}
                      onSelect={() => {
                        setSelectedSlot(slot.timeRange);
                        console.log("Selected slot:", slot.timeRange);
                      }}
                    />
                  ))}
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={() => setStep(1)} data-testid="button-back">
                  Back
                </Button>
                <Button
                  className="flex-1"
                  disabled={!selectedSlot}
                  onClick={() => {
                    console.log("Delivery scheduled for:", selectedSlot);
                    alert("Delivery scheduled successfully!");
                  }}
                  data-testid="button-confirm"
                >
                  Confirm Delivery
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
