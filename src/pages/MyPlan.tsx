import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft, ArrowRight, Save, CheckCircle, Bell } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { destinations } from "@/data/destinations";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StepDestination from "@/components/myplan/StepDestination";
import StepPreferences, { TripPreferences } from "@/components/myplan/StepPreferences";
import PlanTierCard from "@/components/myplan/PlanTierCard";
import AIChatModifier from "@/components/myplan/AIChatModifier";
import PlanPDFDownload from "@/components/myplan/PlanPDFDownload";

type TierKey = "budget" | "luxury" | "deluxe" | "jackpot";

interface TierPlan {
  tierName: string;
  totalCost: string;
  perDayCost: string;
  hotel: { name: string; stars: number; pricePerNight: string };
  highlights: string[];
  days: any[];
}

const steps = ["Destination", "Preferences", "Plans", "Confirm"];

const MyPlan = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [preferences, setPreferences] = useState<TripPreferences>({
    travelDates: "",
    groupSize: "2",
    foodPreference: "no-preference",
    transportPreference: "private-cab",
    hotelStarRating: "3",
    activityLevel: "moderate",
    specialNeeds: "",
    mustVisitSpots: "",
  });
  const [plans, setPlans] = useState<Record<TierKey, TierPlan> | null>(null);
  const [selectedTier, setSelectedTier] = useState<TierKey>("budget");
  const [expandedTier, setExpandedTier] = useState<TierKey | null>(null);
  const [generating, setGenerating] = useState(false);
  const [modifying, setModifying] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const selectedDest = destinations.find((d) => d.id === destination);

  const handleGenerate = async () => {
    if (!user) {
      toast.error("Please sign in to generate a plan");
      navigate("/auth");
      return;
    }

    setGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-itinerary", {
        body: {
          destination: selectedDest?.name || destination,
          days,
          ...preferences,
        },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      if (data?.tiers) {
        setPlans(data.tiers);
        setStep(2);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err: any) {
      console.error("Generate error:", err);
      toast.error(err.message || "Failed to generate plans. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const handleModify = async (request: string) => {
    if (!plans || !selectedTier) return;
    setModifying(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-itinerary", {
        body: {
          destination: selectedDest?.name || destination,
          days,
          ...preferences,
          modifyRequest: request,
          currentPlan: plans[selectedTier],
        },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setPlans((prev) => prev ? { ...prev, [selectedTier]: data } : prev);
      toast.success("Plan updated!");
    } catch (err: any) {
      toast.error(err.message || "Failed to modify plan");
    } finally {
      setModifying(false);
    }
  };

  const handleSave = async () => {
    if (!user || !plans || !selectedTier) return;
    setSaving(true);
    try {
      const { error } = await supabase.from("saved_plans").insert({
        user_id: user.id,
        destination_id: destination,
        destination_name: selectedDest?.name || destination,
        travel_dates: { dates: preferences.travelDates, days } as any,
        preferences: preferences as any,
        selected_tier: selectedTier,
        plan_data: plans[selectedTier] as any,
        status: "confirmed",
      });

      if (error) throw error;

      // Create initial notification
      await supabase.from("notifications").insert({
        user_id: user.id,
        title: `${selectedDest?.name} trip confirmed! 🎉`,
        message: `Your ${plans[selectedTier].tierName} plan for ${selectedDest?.name} has been saved. Get ready for an amazing trip!`,
        type: "confirmation",
      });

      setSaved(true);
      toast.success("Plan saved! You'll receive daily reminders.");
    } catch (err: any) {
      toast.error(err.message || "Failed to save plan");
    } finally {
      setSaving(false);
    }
  };

  const canProceed = () => {
    if (step === 0) return !!destination;
    if (step === 1) return true;
    if (step === 2) return !!selectedTier && !!plans;
    return false;
  };

  const handleNext = () => {
    if (step === 1) {
      handleGenerate();
      return;
    }
    if (step === 2) {
      setStep(3);
      return;
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
              My <span className="text-gradient-gold">Plan</span>
            </h1>
            <p className="text-muted-foreground">AI-powered personalized travel itineraries</p>
          </motion.div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    i < step
                      ? "bg-primary text-primary-foreground"
                      : i === step
                      ? "bg-primary/20 text-primary border-2 border-primary"
                      : "bg-secondary/50 text-muted-foreground border border-border"
                  }`}
                >
                  {i < step ? <CheckCircle className="h-4 w-4" /> : i + 1}
                </div>
                <span className={`text-xs hidden sm:block ${i === step ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                  {s}
                </span>
                {i < steps.length - 1 && <div className={`w-8 h-px ${i < step ? "bg-primary" : "bg-border"}`} />}
              </div>
            ))}
          </div>

          {/* Days selector (visible on step 1) */}
          {step === 1 && (
            <div className="glass-card p-4 mb-6 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Trip Duration</span>
              <div className="flex gap-2">
                {[2, 3, 5, 7, 10, 14].map((n) => (
                  <button
                    key={n}
                    onClick={() => setDays(n)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      days === n
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary/30 text-muted-foreground border-border hover:border-primary/30"
                    }`}
                  >
                    {n}D
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step Content */}
          <div className="glass-card p-6 md:p-8 mb-6">
            {step === 0 && <StepDestination selected={destination} onSelect={setDestination} />}
            {step === 1 && <StepPreferences preferences={preferences} onChange={setPreferences} />}
            {step === 2 && plans && (
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  Choose Your <span className="text-gradient-gold">Plan</span>
                </h2>
                <p className="text-muted-foreground text-sm mb-6">4 curated plans for {selectedDest?.name} — select one and customize with AI</p>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {(Object.keys(plans) as TierKey[]).map((key) => (
                    <PlanTierCard
                      key={key}
                      tierKey={key}
                      plan={plans[key]}
                      isSelected={selectedTier === key}
                      onSelect={() => setSelectedTier(key)}
                      expanded={expandedTier === key}
                      onToggleExpand={() => setExpandedTier(expandedTier === key ? null : key)}
                    />
                  ))}
                </div>

                <AIChatModifier onModify={handleModify} loading={modifying} />
              </div>
            )}
            {step === 3 && plans && (
              <div className="text-center">
                {!saved ? (
                  <>
                    <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                      Confirm Your <span className="text-gradient-gold">{plans[selectedTier]?.tierName}</span> Plan
                    </h2>
                    <p className="text-muted-foreground text-sm mb-6">
                      {selectedDest?.name} • {days} days • {plans[selectedTier]?.totalCost}
                    </p>

                    <div className="glass-card p-5 text-left mb-6 max-w-md mx-auto space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Hotel</span>
                        <span className="text-foreground font-medium">{plans[selectedTier]?.hotel?.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="text-foreground font-medium">{days} days</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Cost</span>
                        <span className="text-primary font-bold">{plans[selectedTier]?.totalCost}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all btn-glow flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {saving ? (
                          <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        ) : (
                          <Save className="h-4 w-4" />
                        )}
                        Confirm & Save Plan
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
                    <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                      Plan <span className="text-gradient-gold">Confirmed!</span> 🎉
                    </h2>
                    <p className="text-muted-foreground text-sm mb-6">
                      Your {selectedDest?.name} plan is saved. You'll receive daily alerts and reminders.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <PlanPDFDownload
                        plan={plans[selectedTier]}
                        destination={selectedDest?.name || destination}
                        preferences={preferences as any}
                      />
                      <button
                        onClick={() => navigate("/dashboard")}
                        className="px-5 py-2.5 rounded-xl border border-border text-foreground font-bold hover:border-primary/30 transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        <Bell className="h-4 w-4" /> Go to Dashboard
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Generating overlay */}
            {generating && (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-3 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
                <p className="font-display text-lg font-bold text-foreground">Generating Your Plans...</p>
                <p className="text-muted-foreground text-sm">AI is crafting 4 unique itineraries for {selectedDest?.name}</p>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          {!generating && step < 3 && (
            <div className="flex justify-between">
              <button
                onClick={() => setStep((s) => Math.max(s - 1, 0))}
                disabled={step === 0}
                className="px-5 py-2.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all flex items-center gap-2 text-sm disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all btn-glow flex items-center gap-2 text-sm disabled:opacity-50"
              >
                {step === 1 ? (
                  <>
                    <Sparkles className="h-4 w-4" /> Generate Plans
                  </>
                ) : step === 2 ? (
                  <>
                    Confirm Selection <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Next <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MyPlan;
