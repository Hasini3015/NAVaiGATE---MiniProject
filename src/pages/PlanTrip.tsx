import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { destinations } from "@/data/destinations";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Sparkles, MapPin, Calendar, IndianRupee, Users, Clock, Star, CheckCircle } from "lucide-react";

const travelTypes = ["Adventure", "Romantic", "Family", "Spiritual", "Solo"];

interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  meals: string;
  hotel: string;
  cost: string;
}

const generateMockItinerary = (destName: string, days: number, budget: string, type: string): ItineraryDay[] => {
  const activities: Record<string, string[]> = {
    Adventure: ["Trekking & Hiking", "River Rafting", "Paragliding", "Rock Climbing", "Zip-lining", "Camping Under Stars"],
    Romantic: ["Sunset Cruise", "Candlelight Dinner", "Couples Spa", "Heritage Walk", "Scenic Drive", "Private Beach Visit"],
    Family: ["Theme Park Visit", "Museum Tour", "Local Market Shopping", "Cultural Show", "Nature Walk", "Cooking Class"],
    Spiritual: ["Temple Visit", "Morning Meditation", "Yoga Session", "Sacred River Ceremony", "Monastery Tour", "Prayer Gathering"],
    Solo: ["Photography Walk", "Local Café Hopping", "Street Food Tour", "Bike Ride", "Journaling at Park", "Meet Fellow Travelers"],
  };

  const typeActivities = activities[type] || activities["Adventure"];

  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    title: i === 0 ? `Arrival & ${destName} Welcome` : i === days - 1 ? `Farewell ${destName}` : `Explore ${destName} - Day ${i + 1}`,
    activities: [
      typeActivities[i % typeActivities.length],
      typeActivities[(i + 1) % typeActivities.length],
      i === 0 ? "Hotel Check-in & Rest" : "Local Area Exploration",
    ],
    meals: "Breakfast, Lunch & Dinner included",
    hotel: `${destName} Premium Stay`,
    cost: budget === "budget" ? "₹3,500" : budget === "mid" ? "₹7,000" : "₹15,000",
  }));
};

const PlanTrip = () => {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("destination") || "";

  const [destination, setDestination] = useState(preselected);
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState("mid");
  const [travelType, setTravelType] = useState("Adventure");
  const [itinerary, setItinerary] = useState<ItineraryDay[] | null>(null);
  const [loading, setLoading] = useState(false);

  const selectedDest = destinations.find((d) => d.id === destination);

  const handleGenerate = () => {
    if (!destination) return;
    setLoading(true);
    setItinerary(null);
    setTimeout(() => {
      const result = generateMockItinerary(selectedDest?.name || destination, days, budget, travelType);
      setItinerary(result);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              AI Trip <span className="text-gradient-gold">Planner</span>
            </h1>
            <p className="text-muted-foreground">Tell us your preferences and we'll create a perfect itinerary</p>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 md:p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Destination */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <MapPin className="h-4 w-4 text-primary" /> Destination
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                >
                  <option value="">Select destination</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              {/* Days */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Calendar className="h-4 w-4 text-primary" /> Number of Days
                </label>
                <select
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "Day" : "Days"}</option>
                  ))}
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <IndianRupee className="h-4 w-4 text-primary" /> Budget Level
                </label>
                <div className="flex gap-3">
                  {[
                    { key: "budget", label: "Budget" },
                    { key: "mid", label: "Mid-Range" },
                    { key: "luxury", label: "Luxury" },
                  ].map((b) => (
                    <button
                      key={b.key}
                      onClick={() => setBudget(b.key)}
                      className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all ${
                        budget === b.key
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary/30 text-muted-foreground border-border hover:border-primary/30"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Travel Type */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Users className="h-4 w-4 text-primary" /> Travel Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {travelTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTravelType(t)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        travelType === t
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary/30 text-muted-foreground border-border hover:border-primary/30"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!destination || loading}
              className="mt-8 w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all btn-glow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Generating Itinerary...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate My Itinerary
                </>
              )}
            </button>
          </motion.div>

          {/* Itinerary Results */}
          {itinerary && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="glass-card p-6">
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  Your {selectedDest?.name} Itinerary
                </h2>
                <p className="text-muted-foreground text-sm">
                  {days} days · {travelType} · {budget === "budget" ? "Budget" : budget === "mid" ? "Mid-Range" : "Luxury"}
                </p>
              </div>

              {itinerary.map((day, i) => (
                <motion.div
                  key={day.day}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <span className="font-display font-bold text-primary">D{day.day}</span>
                    </div>
                    <div className="flex-1 space-y-3">
                      <h3 className="font-display text-lg font-bold text-foreground">{day.title}</h3>
                      <div className="space-y-2">
                        {day.activities.map((a, j) => (
                          <div key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-3.5 w-3.5 text-accent shrink-0" />
                            {a}
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-primary" /> {day.meals}</span>
                        <span className="flex items-center gap-1"><Star className="h-3 w-3 text-primary" /> {day.hotel}</span>
                        <span className="flex items-center gap-1"><IndianRupee className="h-3 w-3 text-primary" /> {day.cost}/day</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Cost Summary */}
              <div className="glass-card p-6">
                <h3 className="font-display text-lg font-bold text-foreground mb-4">Estimated Cost Breakdown</h3>
                <div className="space-y-3">
                  {[
                    { label: "Accommodation", amount: budget === "budget" ? "₹10,500" : budget === "mid" ? "₹21,000" : "₹45,000" },
                    { label: "Food & Dining", amount: budget === "budget" ? "₹4,500" : budget === "mid" ? "₹9,000" : "₹18,000" },
                    { label: "Transport", amount: budget === "budget" ? "₹3,000" : budget === "mid" ? "₹6,000" : "₹12,000" },
                    { label: "Activities", amount: budget === "budget" ? "₹2,000" : budget === "mid" ? "₹5,000" : "₹10,000" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-semibold text-foreground">{item.amount}</span>
                    </div>
                  ))}
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-bold text-foreground">Total Estimate</span>
                    <span className="font-bold text-primary text-lg">
                      {budget === "budget" ? "₹20,000" : budget === "mid" ? "₹41,000" : "₹85,000"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PlanTrip;
