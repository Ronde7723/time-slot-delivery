import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-3 p-8">
      <StatusBadge status="pending" />
      <StatusBadge status="confirmed" />
      <StatusBadge status="in_transit" />
      <StatusBadge status="delivered" />
      <StatusBadge status="failed" />
    </div>
  );
}
