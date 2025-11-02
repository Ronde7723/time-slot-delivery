import { TimeSlotCard } from "../TimeSlotCard";

export default function TimeSlotCardExample() {
  return (
    <div className="max-w-md p-8">
      <TimeSlotCard
        timeRange="7:00-7:30 PM"
        confidence={95}
        trafficLevel="low"
        agentCapacity={8}
        nearbyDeliveries={3}
        isRecommended={true}
        onSelect={() => console.log("Slot selected")}
      />
    </div>
  );
}
