import { Navigation, Mail, Phone, MapPin, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card/40 backdrop-blur-sm">
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <Navigation className="h-6 w-6 text-primary" />
            <span className="font-display text-xl font-black text-foreground">NavAIgate</span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your AI-powered travel companion. Discover India's most incredible destinations, plan smart, and travel better.
          </p>
          <div className="flex gap-3">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-lg bg-secondary/50 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-foreground mb-4">Explore</h4>
          <div className="space-y-2">
            {[
              { to: "/tours", label: "Tours" },
              { to: "/gallery", label: "Gallery" },
              { to: "/blogs", label: "Blogs" },
              { to: "/group-travel", label: "Group Travel" },
              { to: "/plan-trip", label: "Plan Trip" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-display font-bold text-foreground mb-4">Company</h4>
          <div className="space-y-2">
            {[
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
              { to: "/", label: "Privacy Policy" },
              { to: "/", label: "Terms of Service" },
            ].map((l, i) => (
              <Link key={i} to={l.to} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-bold text-foreground mb-4">Get in Touch</h4>
          <div className="space-y-3">
            <a href="mailto:hello@navaigate.in" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Mail className="h-4 w-4 text-primary" /> hello@navaigate.in
            </a>
            <a href="tel:+911234567890" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Phone className="h-4 w-4 text-primary" /> +91 123 456 7890
            </a>
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Mumbai, Maharashtra, India
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">© 2026 NavAIgate. All rights reserved.</p>
        <p className="text-xs text-muted-foreground">Made with ❤️ for travelers across India</p>
      </div>
    </div>
  </footer>
);

export default Footer;
