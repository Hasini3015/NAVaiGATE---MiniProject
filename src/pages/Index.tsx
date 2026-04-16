import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Users, Globe, MapPin, Camera, BookOpen, Shield } from "lucide-react";
import heroImage from "@/assets/hero-india.jpg";
// import { destinations as initialData } from "@/data/destinations";
import axios from "axios";
import DestinationCard from "@/components/DestinationCard";
import FullscreenDestination from "@/components/FullscreenDestination";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";

const stats = [
  { icon: MapPin, value: "20+", label: "Destinations" },
  { icon: Users, value: "10K+", label: "Travelers" },
  { icon: Globe, value: "29", label: "States Covered" },
  { icon: Shield, value: "100%", label: "Safe Trips" },
];

const features = [
  { icon: Sparkles, title: "AI Itinerary", desc: "Get personalized day-wise plans powered by smart algorithms" },
  { icon: Users, title: "Group Travel", desc: "Find fellow travelers and share experiences together" },
  { icon: Camera, title: "Photo Gallery", desc: "Explore stunning travel photography from across India" },
  { icon: BookOpen, title: "Travel Blogs", desc: "Read inspiring stories and practical travel tips" },
];

const Index = () => {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [newDestination, setNewDestination] = useState({ name: "", state: "", description: "" });
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editDestination, setEditDestination] = useState({ name: "", state: "", description: "" });
  const [loadingAdd, setLoadingAdd] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState<number | null>(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/destinations")
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setDestinations(res.data);
          setFetchError(null);
        } else {
          setFetchError("No destinations found in database.");
        }
      })
      .catch((err) => {
        setFetchError("Could not fetch data from backend. Please check if your backend and database are running.");
        setDestinations([]);
      });
  }, []);

  // Add new destination
  const handleAddDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAdd(true);
    try {
      const res = await axios.post("http://localhost:5000/api/destinations", newDestination);
      setDestinations([...destinations, res.data]);
      setNewDestination({ name: "", state: "", description: "" });
    } catch (err) {
      alert("Error adding destination");
    } finally {
      setLoadingAdd(false);
    }
  };

  // Start editing
  const startEdit = (index: number) => {
    setEditIndex(index);
    setEditDestination({
      name: destinations[index].name,
      state: destinations[index].state,
      description: destinations[index].description,
    });
  };

  // Save edit
  const handleEditDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editIndex === null) return;
    setLoadingEdit(true);
    try {
      const id = (destinations[editIndex] as any)._id || (destinations[editIndex] as any).id;
      const res = await axios.put(`http://localhost:5000/api/destinations/${id}`, editDestination);
      const updated = [...destinations];
      updated[editIndex] = res.data;
      setDestinations(updated);
      setEditIndex(null);
    } catch (err) {
      alert("Error editing destination");
    } finally {
      setLoadingEdit(false);
    }
  };

  // Delete destination
  const handleDeleteDestination = async (index: number) => {
    if (!window.confirm("Delete this destination?")) return;
    setLoadingDelete(index);
    try {
      const id = (destinations[index] as any)._id || (destinations[index] as any).id;
      await axios.delete(`http://localhost:5000/api/destinations/${id}`);
      setDestinations(destinations.filter((_, i) => i !== index));
    } catch (err) {
      alert("Error deleting destination");
    } finally {
      setLoadingDelete(null);
    }
  };

  const openFullscreen = (index: number) => setFullscreenIndex(index);
  const closeFullscreen = () => setFullscreenIndex(null);
  const nextDest = () => setFullscreenIndex((prev) => (prev !== null ? (prev + 1) % destinations.length : 0));
  const prevDest = () => setFullscreenIndex((prev) => (prev !== null ? (prev - 1 + destinations.length) % destinations.length : 0));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={heroImage} alt="India travel" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              AI-Powered Travel Planning
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-foreground mb-4 leading-tight">
            Nav<span className="text-gradient-gold">AI</span>gate India
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Plan Smart. Travel Better. Connect with fellow travelers and explore India's most incredible destinations.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tours" className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-all btn-glow">
              Explore Tours
            </Link>
            <Link to="/plan-trip" className="px-8 py-3.5 rounded-xl border border-border bg-card/40 backdrop-blur-sm text-foreground font-semibold text-base hover:bg-card/70 hover:border-primary/30 transition-all flex items-center justify-center gap-2">
              Plan My Trip <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 border-b border-border/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="font-display text-2xl md:text-3xl font-black text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12">Why <span className="text-gradient-gold">NavAIgate</span>?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="glass-card-hover p-6">
                <f.icon className="h-5 w-5 text-primary mx-auto mb-4" />
                <h3 className="font-display font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Destinations + CRUD Controls */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">Top Destinations</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Synced live with your database.</p>
          </div>
          {/* Add Destination Form */}
          <form onSubmit={handleAddDestination} className="mb-8 flex flex-col md:flex-row gap-2 items-center justify-center">
            <input className="border rounded px-2 py-1" required placeholder="Name" value={newDestination.name} onChange={e => setNewDestination({ ...newDestination, name: e.target.value })} disabled={loadingAdd} />
            <input className="border rounded px-2 py-1" required placeholder="State" value={newDestination.state} onChange={e => setNewDestination({ ...newDestination, state: e.target.value })} disabled={loadingAdd} />
            <input className="border rounded px-2 py-1" required placeholder="Description" value={newDestination.description} onChange={e => setNewDestination({ ...newDestination, description: e.target.value })} disabled={loadingAdd} />
            <button type="submit" className="bg-primary text-white px-4 py-1 rounded" disabled={loadingAdd}>{loadingAdd ? "Adding..." : "Add"}</button>
          </form>
          {fetchError ? (
            <div className="text-red-500 text-center font-semibold my-8">{fetchError}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {destinations.slice(0, 8).map((d, i) => (
                <div key={(d as any)._id || (d as any).id || i} className="relative group">
                  <div onClick={() => openFullscreen(i)} className="cursor-pointer">
                    <DestinationCard destination={d} index={i} />
                  </div>
                  {/* Edit/Delete Controls */}
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={() => startEdit(i)} className="bg-yellow-400 text-xs px-2 py-1 rounded" disabled={loadingEdit || loadingDelete !== null}>Edit</button>
                    <button onClick={() => handleDeleteDestination(i)} className="bg-red-500 text-xs px-2 py-1 rounded text-white" disabled={loadingDelete === i || loadingEdit}>{loadingDelete === i ? "Deleting..." : "Delete"}</button>
                  </div>
                  {/* Edit Form */}
                  {editIndex === i && (
                    <form onSubmit={handleEditDestination} className="absolute z-10 bg-white p-2 rounded shadow top-8 left-1/2 -translate-x-1/2 w-60 flex flex-col gap-1">
                      <input className="border rounded px-2 py-1" required placeholder="Name" value={editDestination.name} onChange={e => setEditDestination({ ...editDestination, name: e.target.value })} />
                      <input className="border rounded px-2 py-1" required placeholder="State" value={editDestination.state} onChange={e => setEditDestination({ ...editDestination, state: e.target.value })} />
                      <input className="border rounded px-2 py-1" required placeholder="Description" value={editDestination.description} onChange={e => setEditDestination({ ...editDestination, description: e.target.value })} />
                      <div className="flex gap-2 mt-1">
                        <button type="submit" className="bg-green-500 text-xs px-2 py-1 rounded text-white" disabled={loadingEdit}>{loadingEdit ? "Saving..." : "Save"}</button>
                        <button type="button" onClick={() => setEditIndex(null)} className="bg-gray-300 text-xs px-2 py-1 rounded" disabled={loadingEdit}>Cancel</button>
                      </div>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <Link to="/tours" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              View all {destinations.length} destinations <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <AnimatePresence>
        {fullscreenIndex !== null && destinations[fullscreenIndex] && (
          <FullscreenDestination
            destination={destinations[fullscreenIndex]}
            onClose={closeFullscreen}
            onNext={nextDest}
            onPrev={prevDest}
            currentIndex={fullscreenIndex}
            total={destinations.length}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;