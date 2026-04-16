import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { destination, days, groupSize, foodPreference, transportPreference, hotelStarRating, activityLevel, specialNeeds, mustVisitSpots, travelDates, modifyRequest, currentPlan } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    let systemPrompt = `You are an expert Indian travel planner. Generate detailed travel itineraries for destinations in India.
    
IMPORTANT: Always respond with valid JSON only, no markdown, no code blocks, just raw JSON.

When generating plans, create exactly 4 tiers:
1. "budget" - Budget Friendly: Affordable stays, local transport, street food
2. "luxury" - Luxury: 5-star hotels, private transfers, fine dining
3. "deluxe" - Deluxe: Premium stays, guided tours, curated experiences
4. "jackpot" - Jackpot: Ultra-premium, helicopter rides, exclusive access, personal butler

Each tier must have this exact JSON structure:
{
  "tiers": {
    "budget": {
      "tierName": "Budget Friendly",
      "totalCost": "₹XX,XXX",
      "perDayCost": "₹X,XXX",
      "hotel": { "name": "...", "stars": 2, "pricePerNight": "₹X,XXX" },
      "highlights": ["...", "..."],
      "days": [
        {
          "day": 1,
          "title": "...",
          "activities": [
            { "time": "09:00 AM", "activity": "...", "description": "..." }
          ],
          "meals": { "breakfast": "...", "lunch": "...", "dinner": "..." },
          "transport": "...",
          "dayCost": "₹X,XXX"
        }
      ]
    },
    "luxury": { ... same structure ... },
    "deluxe": { ... same structure ... },
    "jackpot": { ... same structure ... }
  }
}`;

    let userPrompt: string;

    if (modifyRequest && currentPlan) {
      userPrompt = `The user has an existing travel plan and wants modifications.

Current plan tier: ${JSON.stringify(currentPlan)}

User's modification request: "${modifyRequest}"

Modify the plan according to the user's request and return the updated single tier plan in the same JSON structure (just the tier object, not wrapped in "tiers"). Keep everything else the same unless the modification affects it.`;
    } else {
      userPrompt = `Create a detailed ${days}-day travel itinerary for ${destination}, India.

Traveler Preferences:
- Group Size: ${groupSize} people
- Food Preference: ${foodPreference}
- Transport Preference: ${transportPreference}
- Hotel Star Rating Preference: ${hotelStarRating}-star
- Activity Level: ${activityLevel}
- Special Needs: ${specialNeeds || "None"}
- Must Visit Spots: ${mustVisitSpots || "Any popular spots"}
- Travel Dates: ${travelDates || "Flexible"}

Generate all 4 tier plans with realistic Indian pricing in INR. Include real hotel names, real restaurants, real attractions for ${destination}. Make each tier distinctly different in quality and price.`;
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service credits exhausted. Please try again later." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Failed to generate itinerary" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    let content = data.choices?.[0]?.message?.content || "";
    
    // Clean up markdown code blocks if present
    content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      console.error("Failed to parse AI response:", content);
      return new Response(JSON.stringify({ error: "Failed to parse itinerary. Please try again." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-itinerary error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
