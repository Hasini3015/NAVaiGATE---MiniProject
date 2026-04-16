import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, CreditCard, Receipt, PieChart, LogOut, Plus, Calendar, IndianRupee, Plane, Bell, Eye } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

interface Booking {
  id: string;
  type: string;
  destination: string;
  cost: number;
  status: string;
  booking_date: string;
  check_in: string | null;
  check_out: string | null;
  details: any;
}

interface Expense {
  id: string;
  category: string;
  amount: number;
  description: string | null;
  expense_date: string;
}

interface SavedPlan {
  id: string;
  destination_name: string;
  selected_tier: string;
  status: string;
  travel_dates: any;
  plan_data: any;
  created_at: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

const Dashboard = () => {
  const { user, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    const [profileRes, bookingsRes, expensesRes, plansRes, notifRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("user_id", user!.id).single(),
      supabase.from("bookings").select("*").order("booking_date", { ascending: false }),
      supabase.from("expenses").select("*").order("expense_date", { ascending: false }),
      supabase.from("saved_plans").select("*").order("created_at", { ascending: false }),
      supabase.from("notifications").select("*").eq("is_read", false).order("created_at", { ascending: false }).limit(10),
    ]);
    if (profileRes.data) setProfile(profileRes.data);
    if (bookingsRes.data) setBookings(bookingsRes.data as Booking[]);
    if (expensesRes.data) setExpenses(expensesRes.data as Expense[]);
    if (plansRes.data) setSavedPlans(plansRes.data as SavedPlan[]);
    if (notifRes.data) setNotifications(notifRes.data as Notification[]);
    setLoading(false);
  };

  const totalSpent = bookings.reduce((sum, b) => sum + Number(b.cost), 0);
  const expensesByCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
    return acc;
  }, {} as Record<string, number>);

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out");
    navigate("/");
  };

  const dismissNotification = async (id: string) => {
    await supabase.from("notifications").update({ is_read: true }).eq("id", id);
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    hotel: "bg-blue-500/20 text-blue-400",
    food: "bg-orange-500/20 text-orange-400",
    travel: "bg-green-500/20 text-green-400",
    shopping: "bg-pink-500/20 text-pink-400",
    activities: "bg-purple-500/20 text-purple-400",
    other: "bg-muted text-muted-foreground",
  };

  const tierColors: Record<string, string> = {
    budget: "bg-accent/20 text-accent",
    luxury: "bg-primary/20 text-primary",
    deluxe: "bg-purple-500/20 text-purple-400",
    jackpot: "bg-pink-500/20 text-pink-400",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                Welcome, <span className="text-gradient-gold">{profile?.name || "Traveler"}</span>
              </h1>
              <p className="text-muted-foreground text-sm">{profile?.email}</p>
            </div>
            <div className="flex gap-3">
              <Link to="/my-plan" className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-all btn-glow flex items-center gap-2">
                <Plus className="h-4 w-4" /> New Plan
              </Link>
              <Link to="/book" className="px-4 py-2 rounded-xl border border-border text-sm font-medium text-foreground hover:border-primary/30 transition-all flex items-center gap-2">
                <Plus className="h-4 w-4" /> Book
              </Link>
              <button onClick={handleLogout} className="px-4 py-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all flex items-center gap-2 text-sm">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          </div>

          {/* Alerts Banner */}
          {notifications.length > 0 && (
            <div className="mb-6 space-y-2">
              {notifications.slice(0, 3).map((n) => (
                <motion.div key={n.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  className="glass-card p-3 flex items-center justify-between border-l-4 border-l-primary">
                  <div className="flex items-center gap-3">
                    <Bell className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.message}</p>
                    </div>
                  </div>
                  <button onClick={() => dismissNotification(n.id)} className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg hover:bg-secondary/50 transition-all">
                    Dismiss
                  </button>
                </motion.div>
              ))}
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: MapPin, label: "Total Trips", value: bookings.length },
              { icon: IndianRupee, label: "Total Spent", value: `₹${totalSpent.toLocaleString()}` },
              { icon: Plane, label: "Saved Plans", value: savedPlans.length },
              { icon: CreditCard, label: "Active Bookings", value: bookings.filter(b => b.status === "confirmed").length },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="glass-card p-4 text-center">
                <s.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <p className="font-display text-xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Saved Plans */}
          {savedPlans.length > 0 && (
            <div className="mb-8">
              <h2 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Plane className="h-5 w-5 text-primary" /> Your Saved Plans
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedPlans.map((plan) => {
                  const planData = plan.plan_data as any;
                  const travelDates = plan.travel_dates as any;
                  return (
                    <motion.div key={plan.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      onClick={() => navigate(`/plan/${plan.id}`)}
                      className="glass-card p-5 hover:border-primary/20 transition-all cursor-pointer group">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-display font-bold text-foreground text-lg">{plan.destination_name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${tierColors[plan.selected_tier] || tierColors.budget}`}>
                          {plan.selected_tier}
                        </span>
                      </div>
                      <div className="space-y-1.5 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Duration</span>
                          <span className="text-foreground font-medium">{travelDates?.days || "—"} days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Cost</span>
                          <span className="text-primary font-bold">{planData?.totalCost || "—"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hotel</span>
                          <span className="text-foreground font-medium text-right text-xs">{planData?.hotel?.name || "—"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status</span>
                          <span className="text-accent font-medium capitalize">{plan.status}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Bookings */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" /> Your Bookings
              </h2>
              {bookings.length === 0 ? (
                <div className="glass-card p-8 text-center">
                  <p className="text-muted-foreground mb-4">No bookings yet. Start planning!</p>
                  <Link to="/book" className="text-primary hover:underline font-medium">Make your first booking →</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <motion.div key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-4 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-foreground">{b.destination}</p>
                        <p className="text-xs text-muted-foreground capitalize">{b.type} • {new Date(b.booking_date).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-foreground">₹{Number(b.cost).toLocaleString()}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${b.status === "confirmed" ? "bg-accent/20 text-accent" : b.status === "cancelled" ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"}`}>
                          {b.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Expense Breakdown */}
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <PieChart className="h-5 w-5 text-primary" /> Expense Breakdown
              </h2>
              <div className="glass-card p-4">
                {Object.keys(expensesByCategory).length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-4">No expenses tracked yet</p>
                ) : (
                  <div className="space-y-3">
                    {Object.entries(expensesByCategory).map(([cat, amt]) => (
                      <div key={cat} className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-lg capitalize ${categoryColors[cat] || categoryColors.other}`}>{cat}</span>
                        <span className="text-sm font-bold text-foreground">₹{amt.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="border-t border-border pt-3 flex justify-between">
                      <span className="text-sm font-bold text-foreground">Total</span>
                      <span className="text-sm font-bold text-primary">₹{Object.values(expensesByCategory).reduce((a, b) => a + b, 0).toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
