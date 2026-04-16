import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Heart, Shield, Globe, Users, Award, MapPin } from "lucide-react";

const values = [
  { icon: Heart, title: "Passion for Travel", desc: "We live and breathe travel. Every recommendation comes from genuine love for India's diversity." },
  { icon: Shield, title: "Trust & Safety", desc: "Your safety is our priority. We vet every hotel, route, and experience we recommend." },
  { icon: Globe, title: "Local Expertise", desc: "Our team includes locals from every region who know the hidden gems tourists never find." },
  { icon: Users, title: "Community First", desc: "We build communities of travelers who share experiences, tips, and friendships." },
  { icon: Award, title: "Quality Guaranteed", desc: "From budget stays to luxury palaces, every option meets our quality standards." },
  { icon: MapPin, title: "Curated Experiences", desc: "Not just destinations — we craft memorable moments that stay with you forever." },
];

const team = [
  { name: "Arjun Sharma", role: "Founder & CEO", bio: "Former backpacker turned travel tech entrepreneur with 15+ years exploring India." },
  { name: "Priya Menon", role: "Head of Experiences", bio: "Kerala native and certified travel planner passionate about sustainable tourism." },
  { name: "Rahul Verma", role: "Tech Lead", bio: "Built the AI engine that powers our smart itinerary recommendations." },
  { name: "Ananya Das", role: "Community Manager", bio: "Connects travelers across India and manages 50+ active group travel communities." },
];

const About = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            About <span className="text-gradient-gold">NavAIgate</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            We're on a mission to make travel across India effortless, affordable, and unforgettable. NavAIgate combines AI-powered planning with community-driven experiences.
          </p>
        </motion.div>

        {/* Story */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-8 md:p-12 mb-16">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Story</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>NavAIgate was born from a simple frustration: planning a trip across India shouldn't be harder than the trip itself. In 2024, our founder Arjun spent three weeks trying to plan a family trip to Rajasthan — juggling 15 different websites, reading hundreds of reviews, and still not sure if he'd made the right choices.</p>
            <p>That's when the idea struck: what if AI could do the heavy lifting? What if travelers could connect with each other, share costs, and discover hidden gems that guidebooks miss?</p>
            <p>Today, NavAIgate helps thousands of travelers discover India's magic — from the beaches of Goa to the monasteries of Ladakh, from budget backpackers to luxury seekers. We believe every Indian deserves to explore their own country without the planning headache.</p>
          </div>
        </motion.div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="font-display text-2xl font-bold text-foreground text-center mb-8">What We Stand For</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="glass-card-hover p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                  <v.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground text-center mb-8">Meet the Team</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {team.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-card p-6 flex gap-4 items-start">
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-primary text-lg">{t.name.split(" ").map(n => n[0]).join("")}</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground">{t.name}</h3>
                  <p className="text-primary text-xs font-medium mb-1">{t.role}</p>
                  <p className="text-sm text-muted-foreground">{t.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export default About;
