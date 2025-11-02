import { DeliveryCard } from "../DeliveryCard";

export default function DeliveryCardExample() {
  return (
    <div className="max-w-md p-8">
      <DeliveryCard
        id="1"
        recipientName="John Doe"
        deliveryAddress="123 Main St, San Francisco, CA 94102"
        scheduledDate="Nov 3, 2025"
        timeSlot="7:00-7:30 PM"
        status="confirmed"
        packageType="Express Package"
      />
    </div>
  );
}
