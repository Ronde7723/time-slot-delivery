import preferenceImg from "@assets/generated_images/Preference_selection_illustration_2e679e41.png";
import aiImg from "@assets/generated_images/AI_prediction_illustration_2af472f2.png";
import trackingImg from "@assets/generated_images/Live_tracking_illustration_c7189af0.png";
import successImg from "@assets/generated_images/Successful_delivery_illustration_eabd9c3d.png";

const steps = [
  {
    number: "01",
    title: "Share Your Preferences",
    description: "Tell us when you're usually available and your preferred delivery times. Our system learns your routine.",
    image: preferenceImg
  },
  {
    number: "02",
    title: "AI Predicts Best Slots",
    description: "Our AI analyzes traffic patterns, weather, and your schedule to recommend the top 3 optimal delivery windows.",
    image: aiImg
  },
  {
    number: "03",
    title: "Confirm & Track",
    description: "Choose your preferred slot and track your delivery in real-time with live updates and notifications.",
    image: trackingImg
  },
  {
    number: "04",
    title: "Receive On Time",
    description: "Get your package exactly when expected. Our 95% on-time delivery rate speaks for itself.",
    image: successImg
  }
];

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to never miss a delivery again
          </p>
        </div>

        <div className="space-y-24">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
              data-testid={`section-step-${index}`}
            >
              <div className={`space-y-6 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="inline-block">
                  <span className="text-6xl font-bold text-primary/20 font-serif">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold font-serif">
                  {step.title}
                </h3>
                <p className="text-lg text-muted-foreground">
                  {step.description}
                </p>
              </div>
              <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="rounded-2xl overflow-hidden bg-muted/30 p-8">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
