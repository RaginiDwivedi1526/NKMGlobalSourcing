import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Layers,
  PenTool,
  Users,
  ClipboardCheck,
  ShieldCheck,
  Leaf,
  Calculator,
  Truck,
  FlaskConical,
  ArrowRight,
  Globe2,
  FileCheck,
  Target,
  Lightbulb,
  BadgeCheck,
  BarChart4,
  Clock,
  DollarSign,
  Send,
  Search,
  Scissors,
  PackageSearch,
  CheckCircle2,
  Ship,
  TrendingUp,
} from "lucide-react";
import { Layout } from "@/components/Layout";

import heroImg from "@/assets/hero.jpg";
import womens from "@/assets/womens.jpg";
import mens from "@/assets/mens.jpg";
import kids from "@/assets/kids.jpg";
import home from "@/assets/home-textiles.jpg";
import leather from "@/assets/leather.jpg";
import aboutImg from "@/assets/about.jpg";
import sustainabilityImg from "@/assets/sustainability.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | NKM Global Sourcing" },
      {
        name: "description",
        content:
          "End-to-end sourcing solutions: strategic sourcing, product development, vendor management, quality assurance, sustainable sourcing and logistics.",
      },
      { property: "og:title", content: "Services | NKM Global Sourcing" },
      { property: "og:description", content: "Helping brands simplify sourcing and maximize profitability." },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Target, title: "Strategic Sourcing", text: "Multi-country sourcing based on product expertise, capacity, lead time and cost efficiency.", img: heroImg },
  { icon: Lightbulb, title: "Product Development", text: "From concept to creation - trend-driven designs and technical development.", img: womens },
  { icon: Leaf, title: "Sustainable Sourcing", text: "Eco-friendly materials, responsible manufacturing and certified sustainable solutions.", img: sustainabilityImg },
  { icon: Users, title: "Vendor Management", text: "Strong partnerships built on transparency, performance and continuous improvement.", img: leather },
  { icon: ClipboardCheck, title: "Vendor Evaluation & Audit", text: "Rigorous audits and assessments to ensure ethical practices and global compliance.", img: aboutImg },
  { icon: BadgeCheck, title: "Quality Assurance", text: "In-line, mid-line and final inspections to ensure consistent quality at every stage.", img: mens },
  { icon: FlaskConical, title: "Raw Material R&D", text: "Innovating fabrics, trims and accessories for better performance and value.", img: home },
  { icon: Calculator, title: "Product Value Engineering", text: "Re-engineering for cost optimization without compromising quality.", img: kids },
  { icon: Truck, title: "Logistics & Delivery", text: "Smart logistics, global reach and on-time delivery for a seamless experience.", img: heroImg },
  { icon: FileCheck, title: "Compliance & Certifications", text: "We ensure adherence to global standards and help you stay market-ready.", img: sustainabilityImg },
];

const processSteps = [
  { icon: Search, title: "Research & Insights", desc: "We analyze market trends and consumer insights to build the right strategy." },
  { icon: Scissors, title: "Design & Development", desc: "Creative designs and technical expertise bring your ideas to life." },
  { icon: PackageSearch, title: "Sourcing & Sampling", desc: "We source the best materials and develop samples for approval." },
  { icon: CheckCircle2, title: "Production & Quality", desc: "Manufacturing with strict quality control and in-line inspections." },
  { icon: Ship, title: "Logistics & Shipping", desc: "Efficient logistics ensure timely delivery to your desired destination." },
  { icon: TrendingUp, title: "Continuous Improvement", desc: "We review, learn and innovate for long-term growth together." },
];

const reasons = [
  { icon: Globe2, title: "Global Network", desc: "Access to reliable factories across multiple countries." },
  { icon: Users, title: "Expert Team", desc: "Experienced professionals with deep industry knowledge." },
  { icon: ShieldCheck, title: "Quality Commitment", desc: "Uncompromised quality with strict control systems." },
  { icon: Clock, title: "On-Time Delivery", desc: "Reliable timelines and efficient supply chain management." },
  { icon: DollarSign, title: "Cost Efficiency", desc: "Smart solutions for maximum value and profitability." },
  { icon: Leaf, title: "Ethical & Sustainable", desc: "Responsible practices for a better tomorrow." },
];

function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-[#f8f9fa] text-navy min-h-[500px] flex items-center overflow-hidden border-b border-navy/5">
        {/* Right side background image */}
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[60%]">
          <img src={heroImg} alt="Our Services" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8f9fa] via-[#f8f9fa]/80 to-transparent lg:via-[#f8f9fa]/40" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 lg:px-8 w-full">
          <div className="max-w-lg lg:pr-8">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold mb-4">Our Services</p>
            <h1 className="text-4xl lg:text-[2.75rem] font-black leading-[1.15] tracking-tight text-navy">
              End-to-End Sourcing Solutions That Build<br />
              <span className="text-gold mt-1 block">Strong Brands.</span>
            </h1>
            <p className="mt-6 text-[0.85rem] text-muted-foreground leading-relaxed max-w-[450px] font-medium">
              From initial concept to on-time delivery, we manage every detail of the sourcing journey with precision, transparency and passion — so you can focus on what you do best, growing your brand.
            </p>
            <div className="mt-10">
              <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white bg-navy px-7 py-3.5 hover:bg-navy-deep transition-all duration-300 shadow-sm hover:shadow-md rounded-sm">
                Explore Our Services <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do - Services Grid */}
      <section className="py-24 bg-white relative">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-gold/50" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">What We Do</span>
              <div className="h-[1px] w-12 bg-gold/50" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-navy leading-tight">
              Comprehensive Sourcing Services Tailored For You
            </h2>
            <p className="mt-4 text-[0.8rem] text-muted-foreground font-medium max-w-[500px] mx-auto leading-relaxed">
              Our wide range of services are designed to deliver exceptional value at every stage of your product development and supply chain journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {services.map((s) => (
              <div key={s.title} className="bg-white border border-gray-200 flex flex-col group overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 relative rounded-sm">
                {/* Top Image Banner */}
                <div className="h-40 w-full relative overflow-hidden shrink-0 bg-gray-100">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                
                <div className="p-6 flex-grow flex flex-col relative z-10 bg-white">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-gold/30 bg-gold/5 text-gold group-hover:-translate-y-1 transition-transform duration-300 shadow-sm">
                    <s.icon className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <h3 className="text-[0.75rem] font-extrabold text-navy tracking-wide leading-tight mb-3 uppercase">{s.title}</h3>
                  <p className="text-[0.65rem] text-muted-foreground leading-relaxed font-medium">
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-[#051121] text-white relative border-y border-white/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold block mb-3">Our Process</span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-wide">
              A Seamless Journey From Concept To Consumer
            </h2>
          </div>
          
          <div className="relative mt-20">
            {/* Connecting line */}
            <div className="absolute top-8 left-[8%] right-[8%] h-[1px] border-t border-dashed border-gold/30 hidden md:block" />
            
            <div className="grid grid-cols-2 md:grid-cols-6 gap-y-12 gap-x-6 relative z-10">
              {processSteps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="h-16 w-16 rounded-full border border-gold/30 bg-[#0a1628] flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300 relative z-10 shadow-lg">
                    <step.icon className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <span className="text-[1.1rem] font-black mb-2 text-white/90">0{idx + 1}</span>
                  <h4 className="text-[0.65rem] font-bold uppercase tracking-widest mb-3 leading-tight min-h-[30px] flex items-center text-white">{step.title}</h4>
                  <p className="text-[0.6rem] text-white/60 leading-relaxed max-w-[140px] font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner With NKM */}
      <section className="py-24 bg-[#f9fafb]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-12 items-center">
            {/* Left */}
            <div className="lg:w-[35%]">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold mb-3">Why Partner With NKM</p>
              <h2 className="text-3xl lg:text-4xl font-black text-navy leading-[1.1] mb-8">
                More Than A Vendor,<br/>We Are Your Growth Partner.
              </h2>
              <div className="w-12 h-1 bg-gold rounded-full" />
            </div>

            {/* Right */}
            <div className="lg:w-[65%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4 group">
                  <div className="shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center group-hover:bg-gold/5 transition-colors">
                      <r.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[0.7rem] font-extrabold text-navy uppercase tracking-wider mb-2">{r.title}</h4>
                    <p className="text-[0.6rem] text-muted-foreground font-medium leading-relaxed max-w-[200px]">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative bg-[#051121] text-white py-20 overflow-hidden">
        {/* Right diagonal image */}
        <div className="absolute right-0 top-0 bottom-0 w-[50%] hidden lg:block overflow-hidden">
           <img src={heroImg} className="w-full h-full object-cover opacity-50 object-right" />
           <div className="absolute inset-0 bg-gradient-to-r from-[#051121] via-[#051121]/80 to-transparent" />
           {/* Angled cut overlay */}
           <div className="absolute left-0 top-0 bottom-0 bg-[#051121] w-48" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8 flex flex-col md:flex-row items-center gap-8 lg:gap-10">
          <div className="h-[70px] w-[70px] shrink-0 rounded-full border border-gold/30 flex items-center justify-center text-gold">
            <Send className="h-7 w-7 -ml-1 -mt-1" strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="text-2xl lg:text-[2rem] font-black mb-3 tracking-tight">Ready To Elevate Your<br className="hidden lg:block"/> Sourcing Experience?</h2>
            <p className="text-[0.8rem] text-white/80 font-medium mb-8 tracking-wide">Let's create products that drive your brand forward.</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-navy bg-gold px-7 py-3.5 hover:bg-gold/90 transition-all duration-300 shadow-sm rounded-sm">
                Schedule Consultation <ArrowRight className="h-3 w-3" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white border border-white/30 px-7 py-3.5 hover:bg-white/10 transition-all duration-300 rounded-sm">
                Contact Us <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}