import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, CalendarCheck, Phone, Mail, Clock, Linkedin, Instagram, Facebook } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "HOME" },
  { to: "/about", label: "ABOUT US" },
  { to: "/services", label: "SERVICES" },
  { to: "/products", label: "PRODUCTS" },
  { to: "/sustainability", label: "SUSTAINABILITY" },
  { to: "/clients", label: "CLIENTS" },
  { to: "/contact", label: "CONTACT US" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white shadow-sm">
      {/* Top bar */}
      <div className="bg-navy-deep text-navy-foreground py-2 text-[0.7rem] border-b border-navy-foreground/10 hidden md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8 font-medium">
          <div className="flex items-center gap-6">
            <a href="tel:+919899725079" className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span>+91 98997 25079</span>
            </a>
            <a href="mailto:Neerajkmalhotra@nkmbuying.com" className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Mail className="h-3.5 w-3.5 text-gold" />
              <span>Neerajkmalhotra@nkmbuying.com</span>
            </a>
            <div className="flex items-center gap-1.5 text-navy-foreground/75">
              <Clock className="h-3.5 w-3.5 text-gold" />
              <span>Mon - Sat: 9:30 AM - 6:30 PM (IST)</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gold transition-colors" aria-label="LinkedIn">
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a href="#" className="hover:text-gold transition-colors" aria-label="Instagram">
              <Instagram className="h-3.5 w-3.5" />
            </a>
            <a href="#" className="hover:text-gold transition-colors" aria-label="Facebook">
              <Facebook className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-xs font-bold tracking-wider text-foreground/85 transition-colors hover:text-gold pb-1.5 border-b-2 border-transparent [&.active]:text-gold [&.active]:border-gold"
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            Schedule Consultation
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-xs font-bold tracking-wider text-foreground/80 hover:bg-muted [&.active]:text-gold"
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-foreground"
            >
              <CalendarCheck className="h-4 w-4" />
              Schedule Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}