import { motion } from "framer-motion";
import { Crown, Gem, Star, Sparkles, Clock, Utensils, Car, IndianRupee, CheckCircle } from "lucide-react";

interface DayActivity {
  time: string;
  activity: string;
  description: string;
}

interface DayPlan {
  day: number;
  title: string;
  activities: DayActivity[];
  meals: { breakfast: string; lunch: string; dinner: string };
  transport: string;
  dayCost: string;
}

interface TierPlan {
  tierName: string;
  totalCost: string;
  perDayCost: string;
  hotel: { name: string; stars: number; pricePerNight: string };
  highlights: string[];
  days: DayPlan[];
}

interface Props {
  tierKey: string;
  plan: TierPlan;
  isSelected: boolean;
  onSelect: () => void;
  expanded: boolean;
  onToggleExpand: () => void;
}

const tierIcons: Record<string, typeof Crown> = {
  budget: Star,
  luxury: Crown,
  deluxe: Gem,
  jackpot: Sparkles,
};

const tierColors: Record<string, string> = {
  budget: "from-green-500/20 to-green-600/5 border-green-500/30",
  luxury: "from-primary/20 to-primary/5 border-primary/30",
  deluxe: "from-purple-500/20 to-purple-600/5 border-purple-500/30",
  jackpot: "from-amber-400/20 to-amber-500/5 border-amber-400/30",
};

const PlanTierCard = ({ tierKey, plan, isSelected, onSelect, expanded, onToggleExpand }: Props) => {
  const Icon = tierIcons[tierKey] || Star;
  const color = tierColors[tierKey] || tierColors.budget;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border overflow-hidden transition-all ${
        isSelected ? `bg-gradient-to-b ${color} ring-2 ring-primary` : "glass-card hover:border-primary/20"
      }`}
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-foreground">{plan.tierName}</h3>
          </div>
          <div className="text-right">
            <p className="font-display text-xl font-bold text-primary">{plan.totalCost}</p>
            <p className="text-[10px] text-muted-foreground">{plan.perDayCost}/day</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Star className="h-3 w-3 text-primary" />
          <span>{plan.hotel?.name} ({plan.hotel?.stars}★) — {plan.hotel?.pricePerNight}/night</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {plan.highlights?.map((h, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/60 text-muted-foreground border border-border">
              {h}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={onSelect}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-foreground border border-border hover:border-primary/30"
            }`}
          >
            {isSelected ? "✓ Selected" : "Select This Plan"}
          </button>
          <button
            onClick={onToggleExpand}
            className="px-3 py-2 rounded-lg text-sm bg-secondary/50 text-muted-foreground border border-border hover:border-primary/30 transition-all"
          >
            {expanded ? "Hide" : "Details"}
          </button>
        </div>
      </div>

      {expanded && plan.days && (
        <div className="border-t border-border/50 p-5 space-y-4">
          {plan.days.map((day) => (
            <div key={day.day} className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                  D{day.day}
                </span>
                <h4 className="font-display font-bold text-sm text-foreground">{day.title}</h4>
              </div>

              <div className="ml-10 space-y-1.5">
                {day.activities?.map((a, j) => (
                  <div key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 text-primary mt-0.5 shrink-0" />
                    <div>
                      <span className="text-foreground font-medium">{a.time}</span> — {a.activity}
                      {a.description && <p className="text-[10px] mt-0.5 opacity-70">{a.description}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="ml-10 flex flex-wrap gap-3 text-[10px] text-muted-foreground pt-1">
                <span className="flex items-center gap-1"><Utensils className="h-2.5 w-2.5 text-primary" /> {day.meals?.breakfast} · {day.meals?.lunch} · {day.meals?.dinner}</span>
                <span className="flex items-center gap-1"><Car className="h-2.5 w-2.5 text-primary" /> {day.transport}</span>
                <span className="flex items-center gap-1"><IndianRupee className="h-2.5 w-2.5 text-primary" /> {day.dayCost}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default PlanTierCard;
