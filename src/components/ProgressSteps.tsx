import { Check, Star } from "lucide-react";

interface ProgressStepsProps {
  currentStep: number;
}

const steps = [
  { label: "Awards Select", num: 1 },
  { label: "Company Details", num: 2 },
  { label: "Secure Payment", num: 3 },
];

const ProgressSteps = ({ currentStep }: ProgressStepsProps) => {
  return (
    <div className="flex items-center justify-center w-full max-w-2xl mx-auto px-4 py-12">
      {steps.map((step, i) => {
        const isDone = currentStep > step.num;
        const isActive = currentStep === step.num;

        return (
          <div key={step.num} className="flex-1 flex items-center group">
            <div className="flex flex-col items-center relative gap-3 w-full">
              {/* Step Circle */}
              <div
                className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-display font-bold transition-all duration-700 shadow-xl ${isDone
                    ? "gold-gradient text-foreground scale-100"
                    : isActive
                      ? "bg-foreground text-background scale-110 shadow-gold/20"
                      : "bg-secondary text-muted-foreground scale-95 border border-border/50"
                  }`}
              >
                {isDone ? (
                  <Check className="w-6 h-6 stroke-[3px]" />
                ) : isActive ? (
                  <Star className="w-5 h-5 animate-pulse" />
                ) : (
                  step.num
                )}

                {/* Active glow */}
                {isActive && (
                  <div className="absolute inset-0 rounded-2xl gold-gradient opacity-20 blur-xl animate-pulse" />
                )}
              </div>

              {/* Label */}
              <span
                className={`text-[10px] sm:text-xs font-body font-bold uppercase tracking-widest text-center transition-colors duration-500 max-w-[80px] sm:max-w-none ${currentStep >= step.num
                    ? "text-foreground"
                    : "text-muted-foreground/60"
                  }`}
              >
                {step.label}
              </span>

              {/* Progress Line */}
              {i < steps.length - 1 && (
                <div className="absolute left-1/2 w-full top-6 -z-0 pr-6 pl-6">
                  <div className={`h-1 rounded-full transition-all duration-1000 ${isDone ? "gold-gradient shadow-[0_0_10px_rgba(251,191,36,0.3)]" : "bg-border/30"}`} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProgressSteps;

