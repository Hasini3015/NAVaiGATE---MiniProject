import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: "1",
    title: "10 Hidden Gems in Rajasthan You've Never Heard Of",
    excerpt: "Beyond the forts and palaces, Rajasthan hides villages with incredible art, secret oases, and cuisine that will blow your mind.",
    author: "Arjun Sharma",
    date: "Feb 15, 2026",
    readTime: "8 min read",
    category: "Hidden Gems",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
  },
  {
    id: "2",
    title: "The Ultimate Budget Guide to Backpacking Kerala",
    excerpt: "How I explored Kerala's backwaters, beaches, and hill stations for under ₹15,000 in 10 days — complete with detailed cost breakdown.",
    author: "Priya Menon",
    date: "Feb 10, 2026",
    readTime: "12 min read",
    category: "Budget Travel",
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
  },
  {
    id: "3",
    title: "Solo Female Travel in India: A Comprehensive Safety Guide",
    excerpt: "Everything you need to know about solo female travel in India — from choosing destinations to staying safe and meeting fellow travelers.",
    author: "Ananya Das",
    date: "Feb 5, 2026",
    readTime: "15 min read",
    category: "Safety",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
  },
  {
    id: "4",
    title: "Why Hampi Should Be Your Next Weekend Getaway",
    excerpt: "Ancient ruins, boulder landscapes, and a vibe unlike anywhere else. Hampi is affordable, magical, and just a night train away.",
    author: "Rahul Verma",
    date: "Jan 28, 2026",
    readTime: "6 min read",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80",
  },
  {
    id: "5",
    title: "Group Travel 101: How to Find Your Perfect Travel Buddy",
    excerpt: "Not everyone travels the same way. Here's how NavAIgate matches you with compatible travel companions for unforgettable group trips.",
    author: "Ananya Das",
    date: "Jan 20, 2026",
    readTime: "7 min read",
    category: "Group Travel",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    id: "6",
    title: "The Spiritual Trail: Varanasi to Rishikesh in 7 Days",
    excerpt: "A transformative journey through India's spiritual heartland — from the sacred ghats of Varanasi to the yoga capital of the world.",
    author: "Arjun Sharma",
    date: "Jan 12, 2026",
    readTime: "10 min read",
    category: "Spiritual",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80",
  },
];

const Blogs = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
            Travel <span className="text-gradient-gold">Blogs</span>
          </h1>
          <p className="text-muted-foreground">Stories, tips, and guides from seasoned Indian travelers</p>
        </motion.div>

        {/* Featured */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-10">
          <div className="glass-card-hover overflow-hidden group">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                <img src={blogs[0].image} alt={blogs[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/20 backdrop-blur-sm">
                  Featured
                </span>
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <span className="text-xs text-primary font-medium mb-2">{blogs[0].category}</span>
                <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {blogs[0].title}
                </h2>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{blogs[0].excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> {blogs[0].author}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {blogs[0].date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {blogs[0].readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.slice(1).map((blog, i) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card-hover overflow-hidden group cursor-pointer"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-medium bg-card/60 text-foreground backdrop-blur-sm border border-border">
                  {blog.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display font-bold text-foreground text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{blog.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{blog.author}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {blog.readTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export default Blogs;
