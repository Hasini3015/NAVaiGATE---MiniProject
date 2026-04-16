import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Clock, Utensils, Car, Star, IndianRupee, Calendar, Sparkles, Download } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlanPDFDownload from "@/components/myplan/PlanPDFDownload";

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

interface PlanData {
  tierName: string;
  totalCost: string;
  perDayCost: string;
  hotel: { name: string; stars: number; pricePerNight: string };
  highlights: string[];
  days: DayPlan[];
}

const PlanDetail = () => {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user && id) fetchPlan();
  }, [user, id]);

  const fetchPlan = async () => {
    const { data, error } = await supabase
      .from("saved_plans")
      .select("*")
      .eq("id", id)
      .single();
    if (data) setPlan(data);
    if (error) navigate("/dashboard");
    setLoading(false);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!plan) return null;

  const planData = plan.plan_data as PlanData;
  const travelDates = plan.travel_dates as any;
  const preferences = plan.preferences as any;

  const tierGradients: Record<string, string> = {
    budget: "from-accent/20 to-accent/5",
    luxury: "from-primary/20 to-primary/5",
    deluxe: "from-purple-500/20 to-purple-500/5",
    jackpot: "from-pink-500/20 to-pink-500/5",
  };

  const tierColors: Record<string, string> = {
    budget: "text-accent",
    luxury: "text-primary",
    deluxe: "text-purple-400",
    jackpot: "text-pink-400",
  };

  const tierBadge: Record<string, string> = {
    budget: "bg-accent/20 text-accent",
    luxury: "bg-primary/20 text-primary",
    deluxe: "bg-purple-500/20 text-purple-400",
    jackpot: "bg-pink-500/20 text-pink-400",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Back + Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
              <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </Link>

            <div className={`rounded-2xl bg-gradient-to-br ${tierGradients[plan.selected_tier] || tierGradients.budget} p-6 md:p-8 mb-8 border border-border`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">{plan.destination_name}</h1>
                    <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase ${tierBadge[plan.selected_tier] || tierBadge.budget}`}>
                      {planData.tierName}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm flex items-center gap-4">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {travelDates?.days || planData.days?.length} days</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {plan.destination_name}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-display text-3xl font-bold ${tierColors[plan.selected_tier] || tierColors.budget}`}>{planData.totalCost}</p>
                  <p className="text-xs text-muted-foreground">{planData.perDayCost}/day</p>
                </div>
              </div>

              {/* Hotel & Highlights */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-4 w-4 text-primary" />
                    <span className="text-sm font-bold text-foreground">Hotel</span>
                  </div>
                  <p className="text-foreground font-medium">{planData.hotel?.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex">{Array.from({ length: planData.hotel?.stars || 3 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-primary text-primary" />)}</div>
                    <span className="text-xs text-muted-foreground">{planData.hotel?.pricePerNight}/night</span>
                  </div>
                </div>
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-sm font-bold text-foreground">Highlights</span>
                  </div>
                  <ul className="space-y-1">
                    {planData.highlights?.map((h, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-1.5">
                        <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${tierColors[plan.selected_tier]?.replace("text-", "bg-") || "bg-primary"}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Day-by-Day Itinerary */}
          <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" /> Day-by-Day Itinerary
          </h2>

          <div className="space-y-6 mb-8">
            {planData.days?.map((day, idx) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card overflow-hidden"
              >
                {/* Day Header */}
                <div className={`bg-gradient-to-r ${tierGradients[plan.selected_tier] || tierGradients.budget} p-4 border-b border-border`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${tierBadge[plan.selected_tier] || tierBadge.budget}`}>
                        {day.day}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-foreground text-lg">{day.title}</h3>
                        <p className="text-xs text-muted-foreground">Day {day.day}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-bold ${tierColors[plan.selected_tier] || tierColors.budget}`}>{day.dayCost}</span>
                  </div>
                </div>

                <div className="p-4 md:p-5 space-y-5">
                  {/* Activities */}
                  <div>
                    <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-3">
                      <Clock className="h-4 w-4 text-primary" /> Activities
                    </h4>
                    <div className="relative pl-6 space-y-4">
                      <div className="absolute left-2 top-1 bottom-1 w-px bg-border" />
                      {day.activities?.map((act, ai) => (
                        <div key={ai} className="relative">
                          <div className={`absolute -left-4 top-1 h-2.5 w-2.5 rounded-full border-2 ${
                            plan.selected_tier === "budget" ? "border-accent bg-accent/30" :
                            plan.selected_tier === "luxury" ? "border-primary bg-primary/30" :
                            plan.selected_tier === "deluxe" ? "border-purple-400 bg-purple-400/30" :
                            "border-pink-400 bg-pink-400/30"
                          }`} />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-muted-foreground">{act.time}</span>
                              <span className="text-sm font-bold text-foreground">{act.activity}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{act.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Meals */}
                  <div>
                    <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-3">
                      <Utensils className="h-4 w-4 text-primary" /> Meals
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Breakfast", value: day.meals?.breakfast },
                        { label: "Lunch", value: day.meals?.lunch },
                        { label: "Dinner", value: day.meals?.dinner },
                      ].map((meal) => (
                        <div key={meal.label} className="bg-secondary/30 rounded-lg p-2.5 text-center">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">{meal.label}</p>
                          <p className="text-xs font-medium text-foreground">{meal.value || "—"}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Transport */}
                  <div className="flex items-center gap-2 bg-secondary/20 rounded-lg p-3">
                    <Car className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-xs text-muted-foreground">Transport:</span>
                    <span className="text-sm font-medium text-foreground">{day.transport}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <PlanPDFDownload
              plan={planData}
              destination={plan.destination_name}
              preferences={preferences}
            />
            <Link
              to="/my-plan"
              className="px-5 py-2.5 rounded-xl border border-border text-foreground font-bold hover:border-primary/30 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Sparkles className="h-4 w-4" /> Create New Plan
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PlanDetail;
