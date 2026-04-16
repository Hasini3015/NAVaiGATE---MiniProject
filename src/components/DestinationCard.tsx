import { Link } from "react-router-dom";
import { Destination } from "@/data/destinations";
import { MapPin, Calendar, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  destination: Destination;
  index: number;
}

const DestinationCard = ({ destination, index }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
    >
      <Link to={`/destination/${destination.id}`} className="block group">
        <div className="glass-card-hover overflow-hidden">
          <div className="relative h-52 overflow-hidden">
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 flex gap-2">
              {destination.travelTypes.slice(0, 2).map((t) => (
                <span key={t} className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/20 text-primary backdrop-blur-sm border border-primary/20">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="p-4 space-y-2">
            <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
              {destination.name}
            </h3>
            <p className="text-xs text-muted-foreground">{destination.tagline}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-primary" />
                {destination.bestTime.split(",")[0]}
              </span>
              <span className="flex items-center gap-1">
                <IndianRupee className="h-3 w-3 text-primary" />
                {destination.budgetRange.split("–")[0].trim()}+
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default DestinationCard;
