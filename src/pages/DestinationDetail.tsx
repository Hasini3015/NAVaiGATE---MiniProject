import { useParams, Link } from "react-router-dom";
import { destinations } from "@/data/destinations";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Calendar, IndianRupee, MapPin, Star, ArrowLeft, Sparkles } from "lucide-react";

const DestinationDetail = () => {
  const { id } = useParams();
  const dest = destinations.find((d) => d.id === id);

  if (!dest) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Destination not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute bottom-8 left-0 right-0 px-4">
          <div className="container mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Link to="/destinations" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to Destinations
              </Link>
              <h1 className="font-display text-4xl md:text-6xl font-black text-foreground">{dest.name}</h1>
              <p className="text-primary font-medium mt-1">{dest.tagline}</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="glass-card p-6">
                <h2 className="font-display text-xl font-bold text-foreground mb-3">About {dest.name}</h2>
                <p className="text-muted-foreground leading-relaxed">{dest.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {dest.travelTypes.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="glass-card p-6">
                <h2 className="font-display text-xl font-bold text-foreground mb-4">Top Attractions</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {dest.attractions.map((a, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                      <MapPin className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm text-foreground">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="glass-card p-6">
                <h2 className="font-display text-xl font-bold text-foreground mb-4">Recommended Hotels</h2>
                <div className="space-y-3">
                  {dest.hotels.map((h, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                      <div>
                        <p className="font-semibold text-foreground">{h.name}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {Array.from({ length: h.rating }).map((_, j) => (
                            <Star key={j} className="h-3 w-3 fill-primary text-primary" />
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{h.pricePerNight}</p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <div className="glass-card p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Best Time to Visit</p>
                    <p className="font-semibold text-foreground">{dest.bestTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <IndianRupee className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Budget Range</p>
                    <p className="font-semibold text-foreground">{dest.budgetRange}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">State</p>
                    <p className="font-semibold text-foreground">{dest.state}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <Link
                to={`/plan-trip?destination=${dest.id}`}
                className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all btn-glow"
              >
                <Sparkles className="h-4 w-4" />
                Plan Trip to {dest.name}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DestinationDetail;
