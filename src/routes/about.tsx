import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Award,
  Lightbulb,
  Leaf,
  Handshake,
  Target,
  Users,
  ShoppingBag,
  BadgeCheck,
  Globe2,
  Quote,
  ArrowRight,
  Flag,
  ClipboardCheck,
  TrendingUp,
  MapPin,
  Send,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import aboutImg from "@/assets/about.jpg";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | NKM Global Sourcing" },
      {
        name: "description",
        content:
          "Since 1999 NKM Buying Solutions has helped international brands build efficient, scalable and sustainable supply chains through smarter sourcing.",
      },
      { property: "og:title", content: "About Us | NKM Global Sourcing" },
      { property: "og:description", content: "Empowering global brands through smarter sourcing." },
    ],
  }),
  component: About,
});

const stats = [
  { icon: Users, value: "300+", label: "Global Collaborations" },
  { icon: ShoppingBag, value: "1000+", label: "Projects Delivered" },
  { icon: BadgeCheck, value: "25+", label: "Years of Experience" },
  { icon: Globe2, value: "20+", label: "Countries Served" },
];

const values = [
  { icon: Users, title: "Integrity", text: "We believe in transparency, honesty and ethical business practices." },
  { icon: BadgeCheck, title: "Quality", text: "We never compromise on quality and ensure excellence in every detail." },
  { icon: Lightbulb, title: "Innovation", text: "We embrace creativity and continuously improve to stay ahead." },
  { icon: Handshake, title: "Collaboration", text: "We grow together with our partners through trust and teamwork." },
  { icon: Leaf, title: "Sustainability", text: "We are committed to responsible sourcing and a better tomorrow." },
  { icon: Target, title: "Customer Focus", text: "Our clients' success is our purpose and our priority." },
];

const journeySteps = [
  { year: "1999", icon: Flag, title: "Company Established", desc: "NKM Buying Solutions was founded with a vision to redefine sourcing." },
  { year: "2005", icon: Globe2, title: "Global Expansion", desc: "Expanded our network across multiple countries and markets." },
  { year: "2010", icon: Users, title: "Stronger Partnerships", desc: "Built long-term partnerships with leading global retailers and brands." },
  { year: "2016", icon: ClipboardCheck, title: "Process Excellence", desc: "Standardized SOPs and quality systems to ensure consistency and scale." },
  { year: "2020", icon: Leaf, title: "Sustainable Future", desc: "Strengthened our focus on sustainability and ethical supply chains." },
  { year: "2024+", icon: TrendingUp, title: "Growing Together", desc: "Continuing to innovate and create value for global partners." },
];

function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-[#f8f9fa] text-navy min-h-[500px] flex items-center overflow-hidden border-b border-navy/5">
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[50%]">
          <img src={aboutImg} alt="About Us" className="w-full h-full object-cover opacity-90 object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8f9fa] via-[#f8f9fa]/80 to-transparent lg:via-[#f8f9fa]/40" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 lg:px-8 w-full">
          <div className="max-w-lg lg:pr-8">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold mb-4">About Us</p>
            <h1 className="text-4xl lg:text-[2.75rem] font-black leading-[1.1] tracking-tight text-navy">
              Global Sourcing Partner.<br />
              <span className="text-gold mt-2 block">Built on Trust. Driven by Value.</span>
            </h1>
            <p className="mt-8 text-[0.8rem] text-muted-foreground leading-relaxed max-w-[450px] font-medium">
              Since 1999, NKM Buying Solutions has been empowering global fashion brands with innovative sourcing solutions, uncompromised quality, and sustainable practices.
            </p>
            <div className="mt-10">
              <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white bg-navy px-7 py-3.5 hover:bg-navy-deep transition-all duration-300 shadow-sm rounded-sm">
                Partner With Us <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white relative">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-10 items-center">
            {/* Left */}
            <div className="lg:w-[45%]">
              <h2 className="text-3xl lg:text-[2.2rem] font-black text-navy leading-[1.1] mb-6">
                25+ Years of Sourcing Excellence
              </h2>
              <p className="text-[0.8rem] text-muted-foreground font-medium leading-relaxed mb-4">
                Established in 1999 by young, dynamic and new-age entrepreneur Neeraj Kumar Malhotra, NKM Buying Solutions has emerged as a leading force in apparel sourcing and manufacturing.
              </p>
              <p className="text-[0.8rem] text-muted-foreground font-medium leading-relaxed mb-4">
                We are end-to-end solution providers for apparel, home and accessory companies. We manage & facilitate global supply chain requirements for our esteemed clients.
              </p>
              <p className="text-[0.8rem] text-muted-foreground font-medium leading-relaxed">
                With an unwavering commitment to quality, innovation and reliability, we deliver exceptional products for men, women, children and lifestyle categories, serving leading brands and retailers worldwide.
              </p>
            </div>
            
            {/* Right: Stats Grid */}
            <div className="lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-5 w-full bg-[#f9fafb] p-8 lg:p-10 rounded-sm border border-gray-100">
              {stats.map((s) => (
                <div key={s.label} className="bg-white p-6 border border-gray-100 shadow-sm flex items-center gap-5 group hover:border-gold/30 transition-colors duration-300">
                  <div className="shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <s.icon className="h-10 w-10 text-gold stroke-[1.2]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-navy">{s.value}</h3>
                    <p className="text-[0.65rem] text-muted-foreground font-bold mt-1 uppercase tracking-wider">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-24 bg-[#051121] text-white relative">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-16 items-center">
            {/* Left: Image Placeholder */}
            <div className="lg:w-[40%] w-full">
              <div className="aspect-[4/5] w-full rounded-sm overflow-hidden border border-white/10 shadow-xl relative">
                 <img src={aboutImg} className="w-full h-full object-cover object-left" alt="Founder" />
              </div>
            </div>

            {/* Right: Message */}
            <div className="lg:w-[60%] relative">
              <Quote className="absolute -top-10 -right-4 h-32 w-32 text-white/5 opacity-50" />
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold mb-3">From The Founder's Desk</p>
              <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-8">A Message from Our Founder</h2>
              
              <div className="space-y-6 text-[0.85rem] text-white/80 font-medium leading-relaxed relative z-10 max-w-[550px]">
                <p>Our mission is to empower growth by redefining value and delivering globally.</p>
                <p>In an ever-evolving fashion landscape, we are committed to building a supply chain that is agile, ethical and efficient—one that adapts to change while creating long-term value for our partners.</p>
                <p>At NKM, we believe in more than just sourcing products—we build relationships, drive innovation and deliver excellence at every step.</p>
                <p>Thank you to our clients, partners and team for being a part of this incredible journey.</p>
              </div>

              <div className="mt-12 relative z-10">
                <p className="font-extrabold text-white text-sm tracking-wide">— Neeraj Kumar Malhotra</p>
                <p className="text-[0.7rem] text-gold mt-1 font-bold uppercase tracking-widest">Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-black text-navy">Our Values</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-4 lg:divide-x divide-gray-100">
            {values.map((v) => (
              <div key={v.title} className="flex flex-col items-center text-center px-4 group">
                <div className="mb-6 group-hover:-translate-y-1 transition-transform duration-300">
                  <v.icon className="h-10 w-10 text-navy stroke-[1.2]" />
                </div>
                <h4 className="text-[0.7rem] font-extrabold uppercase tracking-widest text-navy mb-3">{v.title}</h4>
                <p className="text-[0.6rem] text-muted-foreground font-medium leading-relaxed max-w-[180px]">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-2xl md:text-3xl font-black text-navy">Our Journey</h2>
          </div>
          
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-8 left-[8%] right-[8%] h-[1px] bg-navy/20 hidden md:block" />
            
            <div className="grid grid-cols-2 md:grid-cols-6 gap-y-12 gap-x-6 relative z-10">
              {journeySteps.map((step, idx) => (
                <div key={step.year} className="flex flex-col items-center text-center group">
                  <div className="h-16 w-16 rounded-full bg-navy flex items-center justify-center text-gold mb-5 shadow-md relative group-hover:-translate-y-1 transition-transform duration-300 border-[3px] border-[#f8f9fa]">
                    <step.icon className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <span className="text-[0.9rem] font-black text-navy mb-2">{step.year}</span>
                  <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-navy mb-3 leading-tight min-h-[30px] flex items-center">{step.title}</h4>
                  <p className="text-[0.6rem] text-muted-foreground leading-relaxed max-w-[140px] font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="bg-white">
        <div className="flex flex-col lg:flex-row border-b border-gray-100">
          {/* Left: Image */}
          <div className="lg:w-1/2 min-h-[400px]">
            <img src={heroImg} className="w-full h-full object-cover opacity-90" alt="Global Presence" />
          </div>
          
          {/* Right: Content */}
          <div className="lg:w-1/2 py-20 px-8 lg:px-16 flex flex-col justify-center">
            <h2 className="text-2xl lg:text-[2.2rem] font-black text-navy leading-tight mb-6 tracking-tight">Global Presence.<br/>Local Expertise.</h2>
            <p className="text-[0.8rem] text-muted-foreground font-medium leading-relaxed mb-10 max-w-[500px]">
              Our sourcing network spans across the globe, supported by strong in-house teams and trusted partners on the ground.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-navy mb-3">
                  <MapPin className="h-[18px] w-[18px] text-gold shrink-0" strokeWidth={2} />
                  <h4 className="text-[0.65rem] font-bold uppercase tracking-widest leading-tight">Netherlands Office</h4>
                </div>
                <p className="text-[0.65rem] text-muted-foreground font-medium leading-relaxed border-l-[1.5px] border-gold/30 pl-3 ml-[9px]">
                  Rode Kruislaan 1433,<br />1111 XD Diemen,<br />The Netherlands
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-navy mb-3">
                  <MapPin className="h-[18px] w-[18px] text-gold shrink-0" strokeWidth={2} />
                  <h4 className="text-[0.65rem] font-bold uppercase tracking-widest leading-tight">India Office</h4>
                </div>
                <p className="text-[0.65rem] text-muted-foreground font-medium leading-relaxed border-l-[1.5px] border-gold/30 pl-3 ml-[9px]">
                  Building No. 23,<br />Subhash Nagar,<br />New Delhi – 110027, India
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-navy mb-3">
                  <MapPin className="h-[18px] w-[18px] text-gold shrink-0" strokeWidth={2} />
                  <h4 className="text-[0.65rem] font-bold uppercase tracking-widest leading-tight">Key Sourcing Regions</h4>
                </div>
                <p className="text-[0.65rem] text-muted-foreground font-medium leading-relaxed border-l-[1.5px] border-gold/30 pl-3 ml-[9px]">
                  India | Bangladesh | Vietnam<br />Turkey | China | Cambodia<br />and more
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#051121] py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-8 text-center md:text-left">
            <div className="h-14 w-14 shrink-0 rounded-full border border-gold/50 flex items-center justify-center text-gold">
              <Send className="h-5 w-5 -ml-1 -mt-1" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-xl md:text-[1.35rem] font-black text-white mb-2 tracking-wide">Let's Build Your Next Success Story Together.</h2>
              <p className="text-[0.75rem] text-white/80 font-medium">From concept to consumer, we're with you at every step.</p>
            </div>
          </div>
          <div className="shrink-0 mt-4 lg:mt-0">
            <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-navy bg-gold px-8 py-3.5 hover:bg-gold/90 transition-colors duration-300 rounded-sm">
              Get In Touch <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}