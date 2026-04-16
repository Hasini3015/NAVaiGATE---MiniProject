import { motion } from "framer-motion";
import { Calendar, Users, Utensils, Car, Star, Activity, Heart, MapPin } from "lucide-react";

export interface TripPreferences {
  travelDates: string;
  groupSize: string;
  foodPreference: string;
  transportPreference: string;
  hotelStarRating: string;
  activityLevel: string;
  specialNeeds: string;
  mustVisitSpots: string;
}

interface Props {
  preferences: TripPreferences;
  onChange: (prefs: TripPreferences) => void;
}

const selectClass = "w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm";
const inputClass = selectClass;

const StepPreferences = ({ preferences, onChange }: Props) => {
  const update = (key: keyof TripPreferences, value: string) => {
    onChange({ ...preferences, [key]: value });
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        Tell Us Your <span className="text-gradient-gold">Preferences</span>
      </h2>
      <p className="text-muted-foreground text-sm mb-6">Help us craft the perfect itinerary for you</p>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-2 gap-5">
        {/* Travel Dates */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <Calendar className="h-4 w-4 text-primary" /> Travel Dates
          </label>
          <input
            type="text"
            placeholder="e.g. March 15 - March 20, 2026"
            value={preferences.travelDates}
            onChange={(e) => update("travelDates", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Group Size */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <Users className="h-4 w-4 text-primary" /> Group Size
          </label>
          <select value={preferences.groupSize} onChange={(e) => update("groupSize", e.target.value)} className={selectClass}>
            <option value="1">Solo Traveler</option>
            <option value="2">Couple (2)</option>
            <option value="3-4">Small Group (3-4)</option>
            <option value="5-8">Medium Group (5-8)</option>
            <option value="9+">Large Group (9+)</option>
          </select>
        </div>

        {/* Food Preference */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <Utensils className="h-4 w-4 text-primary" /> Food Preference
          </label>
          <select value={preferences.foodPreference} onChange={(e) => update("foodPreference", e.target.value)} className={selectClass}>
            <option value="vegetarian">Vegetarian</option>
            <option value="non-vegetarian">Non-Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="jain">Jain</option>
            <option value="no-preference">No Preference</option>
          </select>
        </div>

        {/* Transport */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <Car className="h-4 w-4 text-primary" /> Transport Preference
          </label>
          <select value={preferences.transportPreference} onChange={(e) => update("transportPreference", e.target.value)} className={selectClass}>
            <option value="public">Public Transport</option>
            <option value="private-cab">Private Cab</option>
            <option value="self-drive">Self Drive / Bike</option>
            <option value="mixed">Mixed</option>
          </select>
        </div>

        {/* Hotel Stars */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <Star className="h-4 w-4 text-primary" /> Hotel Star Rating
          </label>
          <div className="flex gap-2">
            {["2", "3", "4", "5"].map((s) => (
              <button
                key={s}
                onClick={() => update("hotelStarRating", s)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all ${
                  preferences.hotelStarRating === s
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary/30 text-muted-foreground border-border hover:border-primary/30"
                }`}
              >
                {s}★
              </button>
            ))}
          </div>
        </div>

        {/* Activity Level */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <Activity className="h-4 w-4 text-primary" /> Activity Level
          </label>
          <div className="flex gap-2">
            {["relaxed", "moderate", "active", "extreme"].map((a) => (
              <button
                key={a}
                onClick={() => update("activityLevel", a)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium border capitalize transition-all ${
                  preferences.activityLevel === a
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary/30 text-muted-foreground border-border hover:border-primary/30"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Special Needs */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <Heart className="h-4 w-4 text-primary" /> Special Needs
          </label>
          <input
            type="text"
            placeholder="e.g. Wheelchair access, elderly-friendly"
            value={preferences.specialNeeds}
            onChange={(e) => update("specialNeeds", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Must Visit */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
            <MapPin className="h-4 w-4 text-primary" /> Must-Visit Spots
          </label>
          <input
            type="text"
            placeholder="e.g. Taj Mahal, local markets"
            value={preferences.mustVisitSpots}
            onChange={(e) => update("mustVisitSpots", e.target.value)}
            className={inputClass}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default StepPreferences;
