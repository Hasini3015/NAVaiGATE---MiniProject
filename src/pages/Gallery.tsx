import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { destinations } from "@/data/destinations";
import { motion } from "framer-motion";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";

const galleryImages = destinations.flatMap((d) => [
  { src: d.image, name: d.name, tagline: d.tagline },
]);

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Travel <span className="text-gradient-gold">Gallery</span>
            </h1>
            <p className="text-muted-foreground">Stunning visuals from India's most beautiful destinations</p>
          </motion.div>

          {/* Masonry-like grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
                onClick={() => setSelectedIndex(i)}
              >
                <img
                  src={img.src}
                  alt={img.name}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    i % 3 === 0 ? "h-72" : i % 3 === 1 ? "h-56" : "h-64"
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-display font-bold text-foreground text-sm">{img.name}</p>
                  <p className="text-xs text-muted-foreground">{img.tagline}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setSelectedIndex(null)}
          >
            <button onClick={() => setSelectedIndex(null)} className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-card/60 border border-border flex items-center justify-center text-foreground">
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedIndex((prev) => (prev! - 1 + galleryImages.length) % galleryImages.length); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-card/60 border border-border flex items-center justify-center text-foreground hover:bg-card"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedIndex((prev) => (prev! + 1) % galleryImages.length); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-card/60 border border-border flex items-center justify-center text-foreground hover:bg-card"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <div className="max-w-4xl max-h-[80vh] px-4" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={selectedIndex}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                src={galleryImages[selectedIndex].src}
                alt={galleryImages[selectedIndex].name}
                className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
              />
              <div className="text-center mt-4">
                <p className="font-display font-bold text-foreground text-lg">{galleryImages[selectedIndex].name}</p>
                <p className="text-sm text-muted-foreground">{galleryImages[selectedIndex].tagline}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Gallery;
