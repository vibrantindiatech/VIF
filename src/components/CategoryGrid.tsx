import {
  Factory,
  Truck,
  ShoppingCart,
  Store,
  Building2,
  UtensilsCrossed,
  Star,
  User,
  Package,
  Award,
} from "lucide-react";
import type { AwardCategory } from "@/data/awardsData";

const iconMap: Record<string, React.ElementType> = {
  Factory, Truck, ShoppingCart, Store, Building2, UtensilsCrossed, Star, User, Package,
};

interface CategoryGridProps {
  categories: AwardCategory[];
  selectedCategory: string | null;
  onSelect: (id: string) => void;
}

const CategoryGrid = ({ categories, selectedCategory, onSelect }: CategoryGridProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {categories.map((cat, i) => {
        const Icon = iconMap[cat.icon] || Star;
        const isSelected = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`group relative p-6 rounded-2xl text-left transition-all duration-500 border-2 overflow-hidden ${isSelected
                ? "bg-card border-gold shadow-2xl scale-[1.02] ring-4 ring-gold/10"
                : "bg-card border-border/40 hover:border-gold/30 shadow-sm hover:shadow-xl"
              }`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {/* Background Accent */}
            <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-3xl transition-opacity duration-500 ${isSelected ? "bg-gold/20 opacity-100" : "bg-gold/5 opacity-0 group-hover:opacity-100"
              }`} />

            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-500 ${isSelected ? "gold-gradient shadow-lg shadow-gold/30 rotate-6" : "bg-secondary group-hover:bg-gold/10"
                }`}
            >
              <Icon className={`w-7 h-7 transition-colors duration-500 ${isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-gold"}`} />
            </div>

            <div className="relative z-10">
              <h3 className={`font-display font-bold text-base sm:text-lg mb-1.5 transition-colors duration-500 ${isSelected ? "text-foreground" : "text-foreground/80"}`}>
                {cat.name}
              </h3>
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-gold animate-pulse" : "bg-muted-foreground/30"}`} />
                <p className={`text-xs font-body tracking-wide transition-colors ${isSelected ? "text-gold font-semibold uppercase" : "text-muted-foreground"}`}>
                  {cat.awards.length} Award Options
                </p>
              </div>
            </div>

            {isSelected && (
              <div className="absolute top-4 right-4">
                <Award className="w-5 h-5 text-gold animate-bounce-slow" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryGrid;

