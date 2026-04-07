import { Check, Info, Sparkles } from "lucide-react";
import type { AwardCategory } from "@/data/awardsData";
import { PRICE_PER_AWARD } from "@/data/awardsData";

interface AwardSelectorProps {
  category: AwardCategory;
  selectedAwards: string[];
  onToggle: (award: string) => void;
}

const AwardSelector = ({ category, selectedAwards, onToggle }: AwardSelectorProps) => {
  return (
    <div className="card-premium p-8 animate-fade-in relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Sparkles className="w-24 h-24 text-gold rotate-12" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 relative z-10">
        <div>
          <h3 className="font-display font-bold text-2xl text-foreground">
            {category.name}
          </h3>
          <p className="text-muted-foreground font-body text-sm mt-1">
            Choose the awards that best represent your excellence in this sector.
          </p>
        </div>
        <div className="bg-gold/10 px-4 py-2 rounded-full border border-gold/20 flex items-center gap-2">
          <Info className="w-4 h-4 text-gold" />
          <span className="text-xs font-bold text-gold uppercase tracking-wider">₹{PRICE_PER_AWARD.toLocaleString()} per award</span>
        </div>
      </div>

      <div className="grid gap-4 relative z-10">
        {category.awards.map((award, i) => {
          const isSelected = selectedAwards.includes(award);
          return (
            <button
              key={award}
              onClick={() => onToggle(award)}
              className={`group w-full flex items-center gap-4 p-5 rounded-xl transition-all duration-300 text-left border-2 animate-fade-in ${isSelected
                  ? "bg-gold/5 border-gold shadow-md sm:translate-x-2"
                  : "bg-secondary/30 border-transparent hover:border-gold/20 hover:bg-secondary/50"
                }`}
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-500 ${isSelected ? "gold-gradient shadow-lg shadow-gold/30 rotate-[360deg]" : "border-2 border-border bg-card group-hover:border-gold/30"
                  }`}
              >
                {isSelected && <Check className="w-4 h-4 text-foreground stroke-[3px]" />}
              </div>
              <span className={`text-base font-body flex-1 transition-colors duration-300 ${isSelected ? "text-foreground font-bold" : "text-muted-foreground group-hover:text-foreground"}`}>
                {award}
              </span>
              {isSelected && (
                <span className="bg-gold text-[10px] font-bold text-foreground px-2 py-1 rounded uppercase tracking-tighter animate-fade-in">
                  Selected
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AwardSelector;

