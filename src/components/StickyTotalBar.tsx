import { PRICE_PER_AWARD } from "@/data/awardsData";
import { ChevronRight, CreditCard } from "lucide-react";

interface StickyTotalBarProps {
  selectedAwards: string[];
  onNext: () => void;
  buttonLabel?: string;
}

const StickyTotalBar = ({ selectedAwards, onNext, buttonLabel = "Continue" }: StickyTotalBarProps) => {
  const total = selectedAwards.length * PRICE_PER_AWARD;

  if (selectedAwards.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-t border-gold/20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] animate-slide-up">
      <div className="container max-w-6xl mx-auto flex items-center justify-between py-5 px-6">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex w-12 h-12 rounded-xl bg-gold/10 items-center justify-center">
            <CreditCard className="w-6 h-6 text-gold" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-body font-bold uppercase tracking-widest leading-none mb-1.5">
              {selectedAwards.length} Selection{selectedAwards.length > 1 ? "s" : ""}
            </p>
            <p className="text-2xl sm:text-3xl font-display font-black text-foreground leading-none">
              Total: <span className="gold-text">₹{total.toLocaleString()}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onNext}
          className="group relative overflow-hidden gold-gradient px-8 sm:px-12 py-3.5 sm:py-4 rounded-xl font-body font-bold text-foreground tracking-wide hover-lift shadow-lg shadow-gold/20 transition-all duration-300 active:scale-95 flex items-center gap-2"
        >
          <span className="relative z-10">{buttonLabel}</span>
          <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </button>
      </div>
    </div>
  );
};

export default StickyTotalBar;

