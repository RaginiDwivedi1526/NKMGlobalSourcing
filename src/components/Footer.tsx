import { Link } from "@tanstack/react-router";
import { Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import logoImg from "@/assets/nkm-logo.png";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/clients", label: "Clients" },
  { to: "/contact", label: "Contact" },
] as const;

const products = [
  "Women's Wear",
  "Men's Wear",
  "Kids Wear",
  "Home Textiles",
  "Leather Products",
  "Pet Collection",
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-8">
        <div>
          <div className="mb-2 inline-block bg-white px-4 py-3 rounded-sm">
            <img 
              src={logoImg} 
              alt="NKM Global Sourcing" 
              className="h-10 lg:h-12 w-auto object-contain"
            />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-foreground/70">
            Creating stronger supply chains, smarter sourcing strategies and sustainable growth
            opportunities for brands worldwide.
          </p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Instagram, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-foreground/20 text-navy-foreground/80 transition-colors hover:border-gold hover:text-gold"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">Quick Links</h4>
          <ul className="mt-5 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-navy-foreground/70 transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">Products</h4>
          <ul className="mt-5 space-y-2.5">
            {products.map((p) => (
              <li key={p}>
                <Link to="/products" className="text-sm text-navy-foreground/70 transition-colors hover:text-gold">
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">Contact Us</h4>
          <ul className="mt-5 space-y-3 text-sm text-navy-foreground/70">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>Building No. 23, Subhash Nagar, New Delhi – 110027, India</span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>Neerajkmalhotra@nkmbuying.com</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>+91 98997 25079</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10 py-5 text-center text-xs text-navy-foreground/50">
        © 2026 NKM Buying Solutions. All Rights Reserved.
      </div>
    </footer>
  );
}