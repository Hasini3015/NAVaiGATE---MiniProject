import { useState, useCallback, useEffect } from "react";
import { destinations, Destination } from "@/data/destinations";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, IndianRupee, Star, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  destination: Destination;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentIndex: number;
  total: number;
}

const FullscreenDestination = ({ destination, onClose, onNext, onPrev, currentIndex, total }: Props) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-background"
    >
      {/* Background Image */}
      <motion.img
        key={destination.id}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        src={destination.image}
        alt={destination.name}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />

      {/* Close */}
      <button onClick={onClose} className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-card/60 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-card transition-all">
        <X className="h-5 w-5" />
      </button>

      {/* Counter */}
      <div className="absolute top-6 left-6 z-10 px-4 py-1.5 rounded-full bg-card/60 backdrop-blur-sm border border-border text-sm text-foreground font-medium">
        {currentIndex + 1} / {total}
      </div>

      {/* Navigation */}
      <button onClick={onPrev} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-card/60 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-card hover:border-primary/30 transition-all">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button onClick={onNext} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-card/60 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-card hover:border-primary/30 transition-all">
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-8 pt-20">
        <div className="max-w-5xl mx-auto">
          <motion.div key={destination.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {/* Tags */}
            <div className="flex gap-2 mb-3 flex-wrap">
              {destination.travelTypes.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/20 backdrop-blur-sm">
                  {t}
                </span>
              ))}
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-foreground mb-1">{destination.name}</h1>
            <p className="text-primary font-medium text-lg mb-4">{destination.tagline}</p>
            <p className="text-muted-foreground max-w-2xl mb-6 text-sm md:text-base leading-relaxed">{destination.description}</p>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{destination.bestTime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground">
                <IndianRupee className="h-4 w-4 text-primary" />
                <span>{destination.budgetRange}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{destination.state}</span>
              </div>
            </div>

            {/* Attractions */}
            <div className="flex flex-wrap gap-2 mb-6">
              {destination.attractions.map((a) => (
                <span key={a} className="px-3 py-1.5 rounded-lg text-xs bg-secondary/40 backdrop-blur-sm border border-border text-foreground">
                  {a}
                </span>
              ))}
            </div>

            {/* Hotels */}
            <div className="flex flex-wrap gap-3 mb-6">
              {destination.hotels.map((h, i) => (
                <div key={i} className="glass-card px-4 py-3 flex items-center gap-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{h.name}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: h.rating }).map((_, j) => (
                        <Star key={j} className="h-2.5 w-2.5 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-primary font-bold text-sm">{h.pricePerNight}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 flex-wrap">
              <Link
                to={`/plan-trip?destination=${destination.id}`}
                onClick={() => { document.body.style.overflow = ""; }}
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-all btn-glow flex items-center gap-2"
              >
                <Sparkles className="h-4 w-4" /> Plan Trip
              </Link>
              <Link
                to={`/group-travel?destination=${destination.id}`}
                onClick={() => { document.body.style.overflow = ""; }}
                className="px-6 py-3 rounded-xl border border-border bg-card/40 backdrop-blur-sm text-foreground font-semibold text-sm hover:bg-card/70 hover:border-primary/30 transition-all flex items-center gap-2"
              >
                <Users className="h-4 w-4" /> Join Group
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom thumbnails */}
      <div className="absolute bottom-0 left-0 right-0 z-[5]">
        <div className="flex justify-center gap-1.5 pb-3">
          {destinations.map((d, i) => (
            <div
              key={d.id}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === currentIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default FullscreenDestination;
