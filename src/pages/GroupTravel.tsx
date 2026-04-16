import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { destinations } from "@/data/destinations";
import { motion } from "framer-motion";
import { Users, MessageCircle, Send, Calendar, IndianRupee, MapPin, CheckCircle, UserPlus } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";

const upcomingTrips = [
  { destination: "Goa", date: "Mar 15–20, 2026", spotsLeft: 4, totalSpots: 8, budget: "₹12,000/person", type: "Adventure", platform: "WhatsApp" },
  { destination: "Ladakh", date: "Jun 5–14, 2026", spotsLeft: 2, totalSpots: 6, budget: "₹35,000/person", type: "Adventure", platform: "Telegram" },
  { destination: "Rishikesh", date: "Apr 10–14, 2026", spotsLeft: 5, totalSpots: 10, budget: "₹8,000/person", type: "Spiritual", platform: "WhatsApp" },
  { destination: "Udaipur", date: "Mar 22–26, 2026", spotsLeft: 3, totalSpots: 6, budget: "₹15,000/person", type: "Romantic", platform: "Telegram" },
  { destination: "Hampi", date: "Apr 1–4, 2026", spotsLeft: 6, totalSpots: 8, budget: "₹6,000/person", type: "Solo", platform: "WhatsApp" },
  { destination: "Manali", date: "May 10–16, 2026", spotsLeft: 3, totalSpots: 8, budget: "₹18,000/person", type: "Family", platform: "Telegram" },
];

const GroupTravel = () => {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("destination") || "";
  const [joinedTrips, setJoinedTrips] = useState<Set<number>>(new Set());

  const handleJoin = (index: number, platform: string) => {
    setJoinedTrips((prev) => new Set(prev).add(index));
    const url = platform === "WhatsApp"
      ? "https://wa.me/911234567890?text=Hi!%20I%20want%20to%20join%20the%20group%20trip"
      : "https://t.me/navaigate";
    toast.success(
      `You'll be redirected to ${platform} to join the group chat!`,
      { action: { label: `Open ${platform}`, onClick: () => window.open(url, "_blank") } }
    );
  };

  const filteredTrips = preselected
    ? upcomingTrips.filter((t) => t.destination.toLowerCase() === destinations.find(d => d.id === preselected)?.name.toLowerCase())
    : upcomingTrips;

  const displayTrips = filteredTrips.length > 0 ? filteredTrips : upcomingTrips;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Group <span className="text-gradient-gold">Travel</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't travel alone! Join like-minded travelers heading to the same destination. We'll connect you via WhatsApp or Telegram group chats.
            </p>
          </motion.div>

          {/* How It Works */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 md:p-8 mb-10">
            <h2 className="font-display text-xl font-bold text-foreground mb-4">How It Works</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { step: "1", icon: MapPin, title: "Pick a Trip", desc: "Browse upcoming group trips or suggest your own destination" },
                { step: "2", icon: UserPlus, title: "Join the Group", desc: "Click join and we'll add you to a WhatsApp or Telegram group chat" },
                { step: "3", icon: Users, title: "Travel Together", desc: "Plan together, split costs, share experiences, and make lifelong friends" },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3">
                    <span className="font-display font-bold text-primary">{s.step}</span>
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-1">{s.title}</h3>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Trips */}
          <h2 className="font-display text-xl font-bold text-foreground mb-6">Upcoming Group Trips</h2>
          <div className="space-y-4">
            {displayTrips.map((trip, i) => {
              const dest = destinations.find((d) => d.name === trip.destination);
              const joined = joinedTrips.has(i);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card-hover overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row">
                    {dest && (
                      <div className="sm:w-40 h-32 sm:h-auto shrink-0">
                        <img src={dest.image} alt={trip.destination} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-bold text-foreground text-lg">{trip.destination}</h3>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">{trip.type}</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3 text-primary" /> {trip.date}</span>
                          <span className="flex items-center gap-1"><IndianRupee className="h-3 w-3 text-primary" /> {trip.budget}</span>
                          <span className="flex items-center gap-1"><Users className="h-3 w-3 text-primary" /> {trip.spotsLeft}/{trip.totalSpots} spots left</span>
                        </div>
                        {/* Spots bar */}
                        <div className="w-32 h-1.5 rounded-full bg-secondary/50">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${((trip.totalSpots - trip.spotsLeft) / trip.totalSpots) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {joined ? (
                          <div className="flex items-center gap-2 text-accent font-semibold text-sm">
                            <CheckCircle className="h-4 w-4" /> Joined!
                          </div>
                        ) : (
                          <button
                            onClick={() => handleJoin(i, trip.platform)}
                            className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-all btn-glow flex items-center gap-2"
                          >
                            {trip.platform === "WhatsApp" ? <MessageCircle className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                            Join via {trip.platform}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Create Your Own */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-8 text-center mt-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-3">Want to Start Your Own Group?</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Pick a destination, set a date, and we'll help you find travel companions. We'll create a group chat on your preferred platform.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <a href="https://wa.me/911234567890?text=I%20want%20to%20start%20a%20group%20trip" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-accent text-accent-foreground font-bold text-sm hover:bg-accent/90 transition-all flex items-center gap-2">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
              <a href="https://t.me/navaigate" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl border border-border bg-card/40 text-foreground font-semibold text-sm hover:bg-card/70 hover:border-primary/30 transition-all flex items-center gap-2">
                <Send className="h-4 w-4" /> Join Telegram
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default GroupTravel;
