import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  ShieldCheck,
  Target,
  Clock,
  Lock,
  Linkedin,
  Instagram,
  Facebook,
  ArrowRight,
} from "lucide-react";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | NKM Global Sourcing" },
      {
        name: "description",
        content:
          "Get in touch with NKM Buying Solutions. Offices in New Delhi, India and Diemen, Netherlands. Let's build something extraordinary together.",
      },
      { property: "og:title", content: "Contact | NKM Global Sourcing" },
      { property: "og:description", content: "Reach out to our global sourcing team today." },
    ],
  }),
  component: Contact,
});

const offices = [
  {
    title: "India Office",
    lines: ["NKM Buying Solutions", "Building No. 23, Subhash Nagar", "New Delhi – 110027, India"],
  },
  {
    title: "Netherlands Office",
    lines: ["Rode Kruislaan 1433", "1111 XD Diemen", "The Netherlands"],
  },
];

const emails = ["Neerajkmalhotra@nkmbuying.com", "Sandeep@nkmbuying.com", "Prithu.Malhotra@nkmbuying.com"];
const phones = ["+91 98997 25079", "+91 83839 53537", "+91 99111 50659"];

const reasons = [
  "Expert advice for your sourcing needs",
  "Customized solutions for your business",
  "Competitive pricing & quality assurance",
  "End-to-end support from concept to delivery",
  "Strong ethical & sustainable practices",
];

const promises = [
  { icon: ShieldCheck, label: "Trusted Partnership" },
  { icon: Target, label: "Tailored Solutions" },
  { icon: Clock, label: "Quick Response" },
];

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-20 text-navy-foreground lg:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              <span className="text-gold">CONTACT</span> US
            </h1>
            <p className="mt-5 text-xl font-semibold md:text-2xl">
              Let's Build Something Extraordinary Together
            </p>
            <p className="mt-5 max-w-xl text-navy-foreground/80">
              Whether you are looking for a reliable sourcing partner, exploring new opportunities, or
              need expert guidance, our team is here to help you succeed.
            </p>
            <div className="mt-10 flex flex-wrap gap-10">
              {promises.map((p) => (
                <div key={p.label}>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-3 max-w-[8rem] text-sm font-semibold">{p.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-navy-foreground/15 bg-navy-deep/60 p-8 shadow-card">
            <h2 className="text-lg font-bold uppercase tracking-wide">Why Connect With Us?</h2>
            <span className="mt-4 block h-1 w-14 rounded-full bg-gold" />
            <ul className="mt-6 space-y-4">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-3 text-navy-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact details + form */}
      <section className="bg-section py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <p className="eyebrow">Get In Touch</p>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">We Are Here For You</h2>
              <p className="mt-3 text-muted-foreground">
                Reach out to us through any of the following channels or fill the form and our team
                will get back to you shortly.
              </p>
              <div className="mt-8 space-y-4">
                {offices.map((o) => (
                  <InfoCard key={o.title} icon={MapPin} title={o.title}>
                    {o.lines.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                  </InfoCard>
                ))}
                <InfoCard icon={Phone} title="Phone">
                  {phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block hover:text-gold">
                      {p}
                    </a>
                  ))}
                </InfoCard>
                <InfoCard icon={Mail} title="Email">
                  {emails.map((e) => (
                    <a key={e} href={`mailto:${e}`} className="block break-all hover:text-gold">
                      {e}
                    </a>
                  ))}
                </InfoCard>
                <InfoCard icon={Linkedin} title="Follow Us">
                  <div className="flex gap-3 pt-1">
                    {[Linkedin, Instagram, Facebook].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-navy-foreground transition-colors hover:bg-gold hover:text-gold-foreground"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </InfoCard>
              </div>
            </div>

            {/* Form */}
            <div className="rounded-2xl border border-navy-foreground/10 bg-navy p-8 text-navy-foreground shadow-card">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 className="h-14 w-14 text-gold" />
                  <h3 className="mt-5 text-2xl font-semibold">Thank You!</h3>
                  <p className="mt-2 max-w-sm text-navy-foreground/75">
                    Your message has been received. Our sourcing team will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    
                    try {
                      // Attempt to send data to our backend endpoint
                      const response = await fetch('/api/contact', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(Object.fromEntries(formData)),
                      });
                      
                      if (response.ok) {
                        setSent(true);
                      } else {
                        console.error('Failed to submit form');
                        alert('Something went wrong. Please try again.');
                      }
                    } catch (err) {
                      console.error('Error submitting form:', err);
                      alert('Could not connect to the server.');
                    }
                  }}
                >
                  <h2 className="text-2xl font-bold">
                    SEND US <span className="text-gold">A MESSAGE</span>
                  </h2>
                  <p className="text-sm text-navy-foreground/70">
                    Please fill out the form below and our team will get in touch with you.
                  </p>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field placeholder="First Name *" name="firstName" />
                    <Field placeholder="Last Name *" name="lastName" />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field placeholder="Email Address *" name="email" type="email" />
                    <Field placeholder="Phone Number *" name="phone" />
                  </div>
                  <Field placeholder="Company Name" name="company" required={false} />
                  <select
                    name="interest"
                    required
                    defaultValue=""
                    className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                  >
                    <option value="" disabled>Subject *</option>
                    <option>General Enquiry</option>
                    <option>New Sourcing Project</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    placeholder="Tell us about your requirements..."
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-gold-foreground shadow-soft transition-transform hover:-translate-y-0.5"
                  >
                    Submit Message <Send className="h-4 w-4" />
                  </button>
                  <p className="flex items-center justify-center gap-2 text-xs text-navy-foreground/60">
                    <Lock className="h-3.5 w-3.5" /> Your information is safe with us. We respect your privacy.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Next step band */}
      <section className="bg-background py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-2xl border border-gold/30 bg-navy px-8 py-10 text-navy-foreground lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Ready To Take The Next Step?</h2>
            <p className="mt-2 max-w-xl text-navy-foreground/70">
              Schedule a consultation with our experts and discover how we can help your business grow.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-gold-foreground shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Schedule Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </Layout>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-soft">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">{title}</h3>
        <div className="mt-1.5 space-y-0.5 text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}

function Field({
  placeholder,
  name,
  type = "text",
  required = true,
}: {
  placeholder: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <input
      name={name}
      type={type}
      required={required}
      placeholder={placeholder}
      className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
    />
  );
}