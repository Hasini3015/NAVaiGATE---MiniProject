import { useState } from "react";
import { destinations } from "@/data/destinations";
import DestinationCard from "@/components/DestinationCard";
import FullscreenDestination from "@/components/FullscreenDestination";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

const types = ["All", "Adventure", "Romantic", "Family", "Spiritual", "Solo"];

const Tours = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);

  const filtered = destinations.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.state.toLowerCase().includes(search.toLowerCase());
    const matchType = filter === "All" || d.travelTypes.includes(filter);
    return matchSearch && matchType;
  });

  const handleCardClick = (destId: string) => {
    const globalIndex = destinations.findIndex((d) => d.id === destId);
    if (globalIndex !== -1) setFullscreenIndex(globalIndex);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Explore <span className="text-gradient-gold">Tours</span>
            </h1>
            <p className="text-muted-foreground">20 handpicked destinations across India — click any to view fullscreen</p>
          </motion.div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-10">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search destinations or states..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card/60 backdrop-blur-sm border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
            <div className="flex gap-2 flex-wrap justify-center">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                    filter === t
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card/40 text-muted-foreground border-border hover:border-primary/30"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Sequential numbered list */}
          <div className="space-y-4">
            {filtered.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                onClick={() => handleCardClick(d.id)}
                className="cursor-pointer glass-card-hover p-4 flex gap-4 items-center group"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="font-display font-bold text-primary text-sm">{i + 1}</span>
                </div>
                <div className="shrink-0 w-20 h-14 rounded-lg overflow-hidden">
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors">{d.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{d.tagline} · {d.state}</p>
                </div>
                <div className="hidden sm:flex gap-2">
                  {d.travelTypes.slice(0, 2).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">{t}</span>
                  ))}
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-xs text-muted-foreground">{d.bestTime.split(",")[0]}</p>
                  <p className="text-xs text-primary font-medium">{d.budgetRange.split("–")[0]}+</p>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-20">No destinations found.</p>
          )}
        </div>
      </div>
      <Footer />

      <AnimatePresence>
        {fullscreenIndex !== null && (
          <FullscreenDestination
            destination={destinations[fullscreenIndex]}
            onClose={() => setFullscreenIndex(null)}
            onNext={() => setFullscreenIndex((prev) => (prev !== null ? (prev + 1) % destinations.length : 0))}
            onPrev={() => setFullscreenIndex((prev) => (prev !== null ? (prev - 1 + destinations.length) % destinations.length : 0))}
            currentIndex={fullscreenIndex}
            total={destinations.length}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tours;
