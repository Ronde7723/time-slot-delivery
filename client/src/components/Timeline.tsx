import { CheckCircle2, Circle } from "lucide-react";

interface TimelineStep {
  label: string;
  completed: boolean;
  active?: boolean;
}

interface TimelineProps {
  steps: TimelineStep[];
}

export function Timeline({ steps }: TimelineProps) {
  return (
    <div className="flex items-center justify-between w-full" data-testid="timeline">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center flex-1">
          <div className="flex flex-col items-center gap-2">
            <div className={`rounded-full flex items-center justify-center transition-colors ${
              step.completed 
                ? "bg-primary text-primary-foreground h-8 w-8" 
                : step.active
                ? "bg-primary/20 text-primary h-8 w-8 animate-pulse"
                : "bg-muted text-muted-foreground h-8 w-8"
            }`}>
              {step.completed ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Circle className="h-4 w-4" />
              )}
            </div>
            <span className={`text-xs text-center ${
              step.completed || step.active ? "text-foreground font-medium" : "text-muted-foreground"
            }`}>
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className={`flex-1 h-0.5 mx-2 ${
              step.completed ? "bg-primary" : "bg-border"
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}
