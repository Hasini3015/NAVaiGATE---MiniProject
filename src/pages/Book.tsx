import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Hotel, Plane, Car, CreditCard, CheckCircle, ArrowRight, IndianRupee, Calendar, MapPin } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { destinations } from "@/data/destinations";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

type BookingType = "hotel" | "flight" | "transport";

const mockHotels: Record<string, { name: string; price: number; rating: number }[]> = {};
destinations.forEach((d) => {
  mockHotels[d.name] = d.hotels.map((h) => ({
    name: h.name,
    price: parseInt(h.pricePerNight.replace(/[^\d]/g, "")) || 3000,
    rating: h.rating,
  }));
});

const Book = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [bookingType, setBookingType] = useState<BookingType>("hotel");
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [selectedHotel, setSelectedHotel] = useState("");
  const [hotelPrice, setHotelPrice] = useState(0);
  const [flightFrom, setFlightFrom] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [loading, setLoading] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [invoiceId, setInvoiceId] = useState("");

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-20 px-4 flex items-center justify-center min-h-screen">
          <div className="glass-card p-8 text-center max-w-md">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Sign In Required</h2>
            <p className="text-muted-foreground mb-6">Please sign in to make bookings</p>
            <button onClick={() => navigate("/auth")} className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold btn-glow">
              Sign In
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const calculateCost = () => {
    if (bookingType === "hotel") return hotelPrice * Math.max(1, daysBetween());
    if (bookingType === "flight") return 3500 + Math.random() * 8000;
    return 500 + Math.random() * 2000;
  };

  const daysBetween = () => {
    if (!checkIn || !checkOut) return 1;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const handlePayment = async () => {
    setLoading(true);
    const cost = Math.round(calculateCost());
    const txnId = `TXN${Date.now()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    const details: Record<string, any> = { bookingType };
    if (bookingType === "hotel") {
      details.hotel = selectedHotel;
      details.nights = daysBetween();
    } else if (bookingType === "flight") {
      details.from = flightFrom;
      details.passengers = passengers;
    }

    // Create booking
    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .insert({
        user_id: user.id,
        type: bookingType,
        destination,
        details,
        check_in: checkIn || null,
        check_out: checkOut || null,
        cost,
        status: "confirmed",
      })
      .select()
      .single();

    if (bookingError) {
      toast.error("Booking failed: " + bookingError.message);
      setLoading(false);
      return;
    }

    // Create invoice
    const { data: invoice, error: invoiceError } = await supabase
      .from("invoices")
      .insert({
        booking_id: booking.id,
        user_id: user.id,
        amount: cost,
        payment_status: "paid",
        transaction_id: txnId,
      })
      .select()
      .single();

    if (invoiceError) {
      toast.error("Invoice creation failed");
      setLoading(false);
      return;
    }

    // Add expense
    await supabase.from("expenses").insert({
      user_id: user.id,
      booking_id: booking.id,
      category: bookingType === "hotel" ? "hotel" : "travel",
      amount: cost,
      description: `${bookingType} booking - ${destination}`,
    });

    setInvoiceId(txnId);
    setBookingComplete(true);
    setLoading(false);
    toast.success("Booking confirmed!");
  };

  const typeOptions = [
    { type: "hotel" as BookingType, icon: Hotel, label: "Hotel" },
    { type: "flight" as BookingType, icon: Plane, label: "Flight" },
    { type: "transport" as BookingType, icon: Car, label: "Transport" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-3xl font-bold text-foreground text-center mb-2">
              Book Your <span className="text-gradient-gold">Journey</span>
            </h1>
            <p className="text-muted-foreground text-center mb-8">Secure your travel arrangements in minutes</p>

            <AnimatePresence mode="wait">
              {bookingComplete ? (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 text-center">
                  <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
                  <p className="text-muted-foreground mb-2">Transaction ID: <span className="text-primary font-mono">{invoiceId}</span></p>
                  <p className="text-muted-foreground mb-6">₹{Math.round(calculateCost()).toLocaleString()} paid successfully</p>
                  <div className="flex gap-3 justify-center">
                    <button onClick={() => navigate("/dashboard")} className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold btn-glow">
                      View Dashboard
                    </button>
                    <button onClick={() => { setBookingComplete(false); setStep(1); }} className="px-6 py-3 rounded-xl border border-border text-foreground font-semibold hover:border-primary/30 transition-all">
                      Book Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6 md:p-8">
                  {/* Progress */}
                  <div className="flex items-center justify-center gap-2 mb-8">
                    {[1, 2, 3].map((s) => (
                      <div key={s} className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                          {s}
                        </div>
                        {s < 3 && <div className={`w-12 h-0.5 ${step > s ? "bg-primary" : "bg-border"}`} />}
                      </div>
                    ))}
                  </div>

                  {step === 1 && (
                    <div className="space-y-6">
                      <h2 className="font-display text-xl font-bold text-foreground">Choose Booking Type</h2>
                      <div className="grid grid-cols-3 gap-3">
                        {typeOptions.map((opt) => (
                          <button key={opt.type} onClick={() => setBookingType(opt.type)}
                            className={`p-4 rounded-xl border text-center transition-all ${bookingType === opt.type ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                            <opt.icon className="h-6 w-6 mx-auto mb-2" />
                            <span className="text-sm font-medium">{opt.label}</span>
                          </button>
                        ))}
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Destination</label>
                        <select value={destination} onChange={(e) => setDestination(e.target.value)}
                          className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50">
                          <option value="">Select destination</option>
                          {destinations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                        </select>
                      </div>

                      <button onClick={() => destination && setStep(2)} disabled={!destination}
                        className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
                        Continue <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" /> {destination} – Details
                      </h2>

                      {bookingType === "hotel" && (
                        <>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-sm text-muted-foreground mb-1 block">Check-in</label>
                              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                                className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50" />
                            </div>
                            <div>
                              <label className="text-sm text-muted-foreground mb-1 block">Check-out</label>
                              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
                                className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50" />
                            </div>
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground mb-2 block">Select Hotel</label>
                            <div className="space-y-2">
                              {(mockHotels[destination] || []).map((h) => (
                                <button key={h.name} onClick={() => { setSelectedHotel(h.name); setHotelPrice(h.price); }}
                                  className={`w-full p-3 rounded-xl border text-left transition-all ${selectedHotel === h.name ? "border-primary bg-primary/10" : "border-border hover:border-primary/30"}`}>
                                  <div className="flex justify-between items-center">
                                    <div>
                                      <p className="font-bold text-foreground text-sm">{h.name}</p>
                                      <p className="text-xs text-muted-foreground">⭐ {h.rating}</p>
                                    </div>
                                    <p className="text-primary font-bold text-sm">₹{h.price.toLocaleString()}/night</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}

                      {bookingType === "flight" && (
                        <>
                          <div>
                            <label className="text-sm text-muted-foreground mb-1 block">Flying from</label>
                            <select value={flightFrom} onChange={(e) => setFlightFrom(e.target.value)}
                              className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50">
                              <option value="">Select city</option>
                              {["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad"].map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground mb-1 block">Travel Date</label>
                            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                              className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50" />
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground mb-1 block">Passengers</label>
                            <input type="number" min={1} max={10} value={passengers} onChange={(e) => setPassengers(parseInt(e.target.value) || 1)}
                              className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50" />
                          </div>
                        </>
                      )}

                      {bookingType === "transport" && (
                        <>
                          <div>
                            <label className="text-sm text-muted-foreground mb-1 block">Travel Date</label>
                            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                              className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50" />
                          </div>
                          <p className="text-sm text-muted-foreground">Includes toll charges, local cab, and transport within {destination}.</p>
                        </>
                      )}

                      <div className="flex gap-3">
                        <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-border text-foreground font-semibold hover:border-primary/30 transition-all">
                          Back
                        </button>
                        <button onClick={() => setStep(3)} className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                          Review <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-primary" /> Payment Summary
                      </h2>

                      <div className="bg-secondary/30 rounded-xl p-4 space-y-2">
                        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Type</span><span className="text-foreground capitalize">{bookingType}</span></div>
                        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Destination</span><span className="text-foreground">{destination}</span></div>
                        {bookingType === "hotel" && selectedHotel && (
                          <>
                            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Hotel</span><span className="text-foreground">{selectedHotel}</span></div>
                            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Nights</span><span className="text-foreground">{daysBetween()}</span></div>
                          </>
                        )}
                        {bookingType === "flight" && (
                          <div className="flex justify-between text-sm"><span className="text-muted-foreground">From</span><span className="text-foreground">{flightFrom}</span></div>
                        )}
                        <div className="border-t border-border pt-2 flex justify-between font-bold">
                          <span className="text-foreground">Total</span>
                          <span className="text-primary flex items-center gap-1"><IndianRupee className="h-4 w-4" />{Math.round(calculateCost()).toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Mock payment form */}
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm text-muted-foreground mb-1 block">Card Number</label>
                          <input type="text" placeholder="4242 4242 4242 4242" maxLength={19}
                            className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50 font-mono" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-sm text-muted-foreground mb-1 block">Expiry</label>
                            <input type="text" placeholder="MM/YY" maxLength={5}
                              className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50 font-mono" />
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground mb-1 block">CVV</label>
                            <input type="text" placeholder="123" maxLength={4}
                              className="w-full py-3 px-4 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-primary/50 font-mono" />
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl border border-border text-foreground font-semibold hover:border-primary/30 transition-all">
                          Back
                        </button>
                        <button onClick={handlePayment} disabled={loading}
                          className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 disabled:opacity-50 transition-all btn-glow flex items-center justify-center gap-2">
                          {loading ? "Processing..." : <><CreditCard className="h-4 w-4" /> Pay Now</>}
                        </button>
                      </div>

                      <p className="text-xs text-muted-foreground text-center">🔒 This is a simulated payment. No real charges will be made.</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Book;
