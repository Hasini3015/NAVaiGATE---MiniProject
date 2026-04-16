import { destinations } from "@/data/destinations";
import { motion } from "framer-motion";
import { MapPin, CheckCircle } from "lucide-react";

interface Props {
  selected: string;
  onSelect: (id: string) => void;
}

const StepDestination = ({ selected, onSelect }: Props) => {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        Choose Your <span className="text-gradient-gold">Destination</span>
      </h2>
      <p className="text-muted-foreground text-sm mb-6">Select from our curated list of 20 stunning destinations</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto pr-1 scrollbar-hide">
        {destinations.map((d, i) => (
          <motion.button
            key={d.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => onSelect(d.id)}
            className={`relative rounded-xl overflow-hidden group text-left transition-all ${
              selected === d.id
                ? "ring-2 ring-primary shadow-lg shadow-primary/20"
                : "ring-1 ring-border hover:ring-primary/40"
            }`}
          >
            <div className="aspect-[4/3] relative">
              <img src={d.image} alt={d.name} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
              {selected === d.id && (
                <div className="absolute top-2 right-2">
                  <CheckCircle className="h-5 w-5 text-primary fill-primary/20" />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-2.5">
                <p className="font-display font-bold text-foreground text-sm">{d.name}</p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5" /> {d.state}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default StepDestination;
