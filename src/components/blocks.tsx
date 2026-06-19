import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function Section({
  children,
  className = "",
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "navy";
}) {
  const bg =
    tone === "navy"
      ? "bg-navy text-navy-foreground"
      : tone === "muted"
        ? "bg-section"
        : "bg-background";
  return (
    <section className={`${bg} py-20 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        className={`mt-3 text-3xl font-bold leading-tight md:text-4xl ${light ? "text-navy-foreground" : "text-foreground"}`}
      >
        {title}
      </h2>
      <span
        className={`mt-4 block h-1 w-16 rounded-full bg-gold ${center ? "mx-auto" : ""}`}
      />
      {subtitle && (
        <p className={`mt-5 text-base leading-relaxed ${light ? "text-navy-foreground/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function GoldButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground shadow-soft transition-transform hover:-translate-y-0.5"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function NavyButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground shadow-soft transition-transform hover:-translate-y-0.5"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function OutlineButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/40 px-6 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:border-gold hover:text-gold"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-section">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] text-foreground md:text-5xl">
            {title} {highlight && <span className="text-gold">{highlight}</span>}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
          {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
        </div>
        {image && (
          <div className="overflow-hidden rounded-2xl shadow-card">
            <img src={image} alt={title} className="h-full w-full object-cover" loading="lazy" />
          </div>
        )}
      </div>
    </section>
  );
}

export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-navy-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-navy-foreground md:text-3xl">
            Looking For A Reliable Global Sourcing Partner?
          </h2>
          <p className="mt-3 max-w-xl text-navy-foreground/70">
            Let's build your next collection together and create a sourcing strategy tailored to your
            growth goals.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <GoldButton to="/contact">Schedule Consultation</GoldButton>
          <OutlineButton to="/contact">Contact Us</OutlineButton>
        </div>
      </div>
    </section>
  );
}