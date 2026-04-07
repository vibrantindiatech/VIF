import { X, Trophy, MinusCircle } from "lucide-react";

interface SelectedAwardsSummaryProps {
  selectedAwards: string[];
  onRemove: (award: string) => void;
}

const SelectedAwardsSummary = ({ selectedAwards, onRemove }: SelectedAwardsSummaryProps) => {
  if (selectedAwards.length === 0) {
    return (
      <div className="card-premium p-8 text-center bg-secondary/20 border-dashed animate-pulse">
        <Trophy className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-20" />
        <p className="text-sm font-body text-muted-foreground italic">No awards selected yet</p>
      </div>
    );
  }

  return (
    <div className="card-premium p-6 sm:p-8 space-y-6 animate-fade-in border-gold/20 shadow-xl shadow-gold/5">
      <div className="flex items-center justify-between border-b border-border/50 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
            <Trophy className="w-5 h-5 text-foreground" />
          </div>
          <h3 className="font-display font-bold text-lg">Your Selection</h3>
        </div>
        <span className="bg-gold/10 text-gold px-3 py-1 rounded-full text-xs font-bold ring-1 ring-gold/20">
          {selectedAwards.length} Items
        </span>
      </div>

      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        {selectedAwards.map((award) => (
          <div
            key={award}
            className="flex items-start justify-between gap-4 p-3.5 rounded-xl bg-secondary/40 border border-border/30 hover:border-gold/30 hover:bg-white transition-all group animate-slide-in"
          >
            <span className="text-sm font-body text-foreground/80 leading-snug group-hover:text-foreground">
              {award}
            </span>
            <button
              onClick={() => onRemove(award)}
              className="p-1 px-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all flex items-center gap-1 group/btn"
              title="Remove selection"
            >
              <MinusCircle className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-tighter opacity-0 group-hover/btn:opacity-100 transition-opacity">Remove</span>
            </button>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-border/50">
        <p className="text-[10px] text-muted-foreground font-body uppercase tracking-[0.2em] text-center">
          Vibrant India Awards 2026 Participation
        </p>
      </div>
    </div>
  );
};

export default SelectedAwardsSummary;
