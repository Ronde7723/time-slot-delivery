import { Timeline } from "../Timeline";

export default function TimelineExample() {
  return (
    <div className="max-w-4xl p-8">
      <Timeline
        steps={[
          { label: "Order Placed", completed: true },
          { label: "Confirmed", completed: true },
          { label: "In Transit", completed: true, active: true },
          { label: "Out for Delivery", completed: false },
          { label: "Delivered", completed: false }
        ]}
      />
    </div>
  );
}
