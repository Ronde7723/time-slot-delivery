const stats = [
  { value: "30%", label: "Fewer Missed Deliveries" },
  { value: "95%", label: "On-Time Rate" },
  { value: "50K+", label: "Deliveries Completed" },
  { value: "100%", label: "Carbon Neutral Routes" }
];

export function StatsBar() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm md:text-base opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
