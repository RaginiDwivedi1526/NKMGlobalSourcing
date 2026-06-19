import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Globe2,
  TrendingUp,
  PenTool,
  ShieldCheck,
  CheckCircle2,
  Users,
  Package,
  Award,
  Search,
  Layers,
  Boxes,
  Truck,
  ArrowRight,
  Target,
  Lightbulb,
  Leaf,
  ClipboardCheck,
  FlaskConical,
  Calculator,
  FileCheck,
  Star,
  Quote,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Layout } from "@/components/Layout";

import heroImg from "@/assets/hero.jpg";
import aboutImg from "@/assets/about.jpg";
import womens from "@/assets/womens.jpg";
import mens from "@/assets/mens.jpg";
import kids from "@/assets/kids.jpg";
import home from "@/assets/home-textiles.jpg";
import leather from "@/assets/leather.jpg";
import pets from "@/assets/pets.jpg";
import sustainabilityImg from "@/assets/sustainability.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NKM Global Sourcing | We Source. You Succeed." },
      {
        name: "description",
        content:
          "Global sourcing excellence for fashion brands that want to scale faster. NKM Buying Solutions helps brands source smarter, cut costs and grow since 1999.",
      },
      { property: "og:title", content: "NKM Global Sourcing | We Source. You Succeed." },
      {
        property: "og:description",
        content: "Global sourcing partner for leading fashion and lifestyle brands worldwide.",
      },
    ],
  }),
  component: Index,
});

const productExpertise = [
  { img: womens, title: "Women's Wear", text: "Trendy. Versatile. Expertly sourced." },
  { img: mens, title: "Men's Wear", text: "Essential styles. Superior quality." },
  { img: kids, title: "Kids Wear", text: "Playful styles. Trusted quality." },
  { img: home, title: "Home Textiles", text: "Comfort. Quality. Beautifully sourced." },
  { img: leather, title: "Leather Products", text: "Leather refined. Crafted to perfection." },
  { img: pets, title: "Pet Collection", text: "Comfort & quality in every detail." },
];

const trustBrands = [
  "Ashley Stewart",
  "AVON",
  "TJ Maxx",
  "HSN",
  "Ashro",
  "Ross",
  "Burlington",
  "Cititrends",
];

const brandLogos: Record<string, React.ReactNode> = {
  "Ashley Stewart": (
    <svg className="h-14 lg:h-16 max-w-[180px] lg:max-w-[220px] w-full" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="26" fill="#111" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">ASHLEY</text>
      <path d="M72 13 C68 13, 67 19, 72 23 C76 25, 78 22, 80 20 C82 22, 84 25, 88 23 C93 19, 92 13, 88 13 C84 13, 82 17, 80 19 C78 17, 76 13, 72 13 Z" fill="#d946ef" />
      <text x="96" y="26" fill="#111" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">STEWART</text>
    </svg>
  ),
  AVON: (
    <svg className="h-14 lg:h-16 max-w-[160px] lg:max-w-[200px] w-full" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="60" y="21" fill="#111" fontSize="16" fontWeight="500" letterSpacing="0.25em" textAnchor="middle" fontFamily="Georgia, serif">AVON</text>
    </svg>
  ),
  "TJ Maxx": (
    <svg className="h-14 lg:h-16 max-w-[160px] lg:max-w-[200px] w-full" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="60" y="22" fill="#e11d48" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="'Trebuchet MS', sans-serif" fontStyle="italic">T.j.maxx</text>
    </svg>
  ),
  HSN: (
    <svg className="h-14 lg:h-16 w-14 lg:w-16" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18" fill="#0284c7" />
      <text x="20" y="26" fill="white" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">HSN</text>
    </svg>
  ),
  Ashro: (
    <svg className="h-14 lg:h-16 max-w-[160px] lg:max-w-[200px] w-full" viewBox="0 0 120 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="4" width="110" height="28" stroke="#111" strokeWidth="1.5" />
      <text x="60" y="23" fill="#111" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.15em">ASHRO</text>
    </svg>
  ),
  Ross: (
    <svg className="h-14 lg:h-16 max-w-[150px] lg:max-w-[190px] w-full" viewBox="0 0 110 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="55" y="21" fill="#0284c7" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">ROSS</text>
      <line x1="15" y1="26" x2="95" y2="26" stroke="#0284c7" strokeWidth="2" />
      <line x1="25" y1="30" x2="85" y2="30" stroke="#f97316" strokeWidth="1.5" />
    </svg>
  ),
  Burlington: (
    <svg className="h-14 lg:h-16 max-w-[170px] lg:max-w-[210px] w-full" viewBox="0 0 130 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="65" y="21" fill="#be123c" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="Georgia, serif">Burlington</text>
    </svg>
  ),
  Cititrends: (
    <svg className="h-14 lg:h-16 max-w-[180px] lg:max-w-[220px] w-full" viewBox="0 0 130 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="65" y="22" fill="#111" fontSize="14" fontWeight="900" textAnchor="middle" letterSpacing="0.04em" fontFamily="'Arial Black', sans-serif">CITITRENDS</text>
    </svg>
  ),
};

function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#051121] text-white min-h-[650px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Global apparel sourcing" className="h-full w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051121] via-[#051121]/80 to-transparent" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 lg:px-8 w-full mb-16">
          <div className="max-w-2xl">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold mb-4">
              Global Sourcing. Global Impact.
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-black leading-[1.05] tracking-tight mb-6 text-white">
              Global Apparel Sourcing<br />
              Partner For Leading<br />
              Fashion Brands
            </h1>
            <p className="text-[0.8rem] text-white/90 leading-relaxed font-medium mb-10 max-w-lg">
              From Concept To Consumer — We Deliver Innovative, Sustainable & Cost-Effective Sourcing Solutions Across Apparel, Home Textiles, Leather & Lifestyle Products.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-navy bg-gold px-7 py-3.5 hover:bg-gold/90 transition-all duration-300 rounded-sm">
                Explore Services <ArrowRight className="h-3 w-3" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white border border-white/40 px-7 py-3.5 hover:bg-white/10 transition-all duration-300 rounded-sm">
                Book A Meeting <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar Stats */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#051121]/95 backdrop-blur-md border-t border-white/10 z-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              <div className="flex items-center justify-center lg:justify-start gap-4 py-6 px-4 md:px-8">
                <Users className="h-8 w-8 text-gold stroke-[1.2]" />
                <div>
                  <div className="text-xl font-black leading-none mb-1">300+</div>
                  <div className="text-[0.55rem] text-white/60 font-bold uppercase tracking-widest leading-none">Global Collaborations</div>
                </div>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 py-6 px-4 md:px-8">
                <Package className="h-8 w-8 text-gold stroke-[1.2]" />
                <div>
                  <div className="text-xl font-black leading-none mb-1">1000+</div>
                  <div className="text-[0.55rem] text-white/60 font-bold uppercase tracking-widest leading-none">Projects Delivered</div>
                </div>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 py-6 px-4 md:px-8">
                <Award className="h-8 w-8 text-gold stroke-[1.2]" />
                <div>
                  <div className="text-xl font-black leading-none mb-1">25+</div>
                  <div className="text-[0.55rem] text-white/60 font-bold uppercase tracking-widest leading-none">Years Experience</div>
                </div>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 py-6 px-4 md:px-8">
                <Globe2 className="h-8 w-8 text-gold stroke-[1.2]" />
                <div>
                  <div className="text-xl font-black leading-none mb-1">20+</div>
                  <div className="text-[0.55rem] text-white/60 font-bold uppercase tracking-widest leading-none">Countries Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Global Brands Choose NKM */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[1rem] font-black uppercase tracking-widest text-navy">Why Global Brands Choose NKM</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 lg:divide-x divide-gray-100">
            <div className="flex flex-col items-center text-center px-4">
              <Globe2 className="h-10 w-10 text-navy mb-5 stroke-[1.2]" />
              <h4 className="text-[0.75rem] font-extrabold text-navy mb-2 tracking-wide">Multi-Country Sourcing</h4>
              <p className="text-[0.65rem] text-muted-foreground leading-relaxed font-medium">Source from India, Bangladesh, Vietnam and other global manufacturing hubs.</p>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <TrendingUp className="h-10 w-10 text-navy mb-5 stroke-[1.2]" />
              <h4 className="text-[0.75rem] font-extrabold text-navy mb-2 tracking-wide">Trend & Market Intelligence</h4>
              <p className="text-[0.65rem] text-muted-foreground leading-relaxed font-medium">Stay ahead with consumer insights, fashion forecasting and market intelligence.</p>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <PenTool className="h-10 w-10 text-navy mb-5 stroke-[1.2]" />
              <h4 className="text-[0.75rem] font-extrabold text-navy mb-2 tracking-wide">Design & Product Development</h4>
              <p className="text-[0.65rem] text-muted-foreground leading-relaxed font-medium">European design support with innovative solutions tailored to your brand.</p>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <ShieldCheck className="h-10 w-10 text-navy mb-5 stroke-[1.2]" />
              <h4 className="text-[0.75rem] font-extrabold text-navy mb-2 tracking-wide">Quality & Compliance</h4>
              <p className="text-[0.65rem] text-muted-foreground leading-relaxed font-medium">Strict SOPs, quality assurance and ethical compliance for peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 25+ Years Of Apparel Sourcing Excellence */}
      <section className="bg-[#f8f9fa] overflow-hidden">
        <div className="flex flex-col lg:flex-row min-h-[500px]">
          {/* Left Image */}
          <div className="lg:w-[45%] h-[400px] lg:h-auto">
            <img src={aboutImg} className="w-full h-full object-cover" alt="About NKM" />
          </div>
          
          {/* Right Content */}
          <div className="lg:w-[55%] flex flex-col md:flex-row">
            <div className="w-full md:w-[60%] py-16 px-8 lg:px-12 bg-white flex flex-col justify-center">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold mb-3">About NKM Buying Solutions</p>
              <h2 className="text-2xl lg:text-[1.75rem] font-black text-navy leading-tight mb-6">25+ Years Of Apparel Sourcing Excellence</h2>
              <p className="text-[0.7rem] text-muted-foreground leading-relaxed mb-4 font-medium">
                Established in 1999, NKM Buying Solutions is a trusted partner for global retailers and brands. We manage the entire sourcing and supply chain process with a focus on quality, innovation, sustainability and timely delivery.
              </p>
              <p className="text-[0.7rem] text-muted-foreground leading-relaxed mb-8 font-medium">
                Our experienced team works closely with clients to deliver value at every step — from product development to final delivery.
              </p>
              <div>
                <Link to="/about" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white bg-navy px-6 py-3 hover:bg-navy-deep transition-all duration-300 rounded-sm">
                  Read Our Story <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Dark Quote Block */}
            <div className="w-full md:w-[40%] bg-[#051121] text-white p-10 flex flex-col justify-center relative">
              <Quote className="h-8 w-8 text-gold mb-6" />
              <p className="text-[0.8rem] font-medium leading-relaxed mb-8 text-white/90">
                Our mission is to empower growth by redefining value and delivering world-class products that connect with consumers globally.
              </p>
              <div>
                <p className="font-bold text-[0.7rem] text-white tracking-wide">— Neeraj Kumar Malhotra</p>
                <p className="text-[0.6rem] text-gold mt-1 uppercase tracking-widest font-bold">Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* End-To-End Sourcing Solutions */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[1rem] font-black uppercase tracking-widest text-navy">End-To-End Sourcing Solutions</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-5">
            {[
              { icon: Target, title: "Strategic Sourcing", text: "Multi-country sourcing based on product expertise." },
              { icon: PenTool, title: "Product Development", text: "From concept to creation with trend-driven designs." },
              { icon: Leaf, title: "Sustainable Products", text: "Eco-friendly fabrics and responsible production." },
              { icon: Users, title: "Vendor Management", text: "Strong vendor relationships and continuous improvement." },
              { icon: ClipboardCheck, title: "Vendor Evaluation & Audit", text: "Rigorous audits ensuring compliance & ethics." },
              { icon: BadgeCheck, title: "Quality Assurance", text: "In-line, mid-line and final inspection at every stage." },
              { icon: FlaskConical, title: "Raw Material R&D", text: "Innovating fabrics and trims for better value." },
              { icon: Calculator, title: "Product Value Engineering", text: "Re-engineering for cost optimization without compromising quality." },
              { icon: Truck, title: "Logistics Management", text: "Smart logistics, global reach. On-time delivery." },
            ].map((s) => (
              <div key={s.title} className="bg-white border border-gray-100 p-6 flex flex-col items-center text-center w-full sm:w-[calc(50%-10px)] lg:w-[calc(20%-16px)] min-w-[200px] shadow-sm hover:shadow-md transition-shadow rounded-sm">
                <div className="h-12 w-12 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center text-gold mb-5">
                  <s.icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="text-[0.7rem] font-extrabold text-navy tracking-wide mb-2 leading-tight uppercase">{s.title}</h3>
                <p className="text-[0.6rem] text-muted-foreground leading-relaxed font-medium">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* From Idea To Retail Shelf */}
      <section className="py-24 bg-[#051121] text-white relative">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-[1rem] font-black uppercase tracking-widest text-white">From Idea To Retail Shelf</h2>
          </div>
          
          <div className="relative">
            {/* Connecting dashed line */}
            <div className="absolute top-8 left-[10%] right-[10%] h-[1px] border-t border-dashed border-white/20 hidden md:block" />
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-6 relative z-10">
              {[
                { icon: Search, title: "Research & Fabric\nDevelopment", desc: "Innovating the core of every thread." },
                { icon: PenTool, title: "Design & Product\nDevelopment", desc: "Creating what the market will remember." },
                { icon: ClipboardCheck, title: "Merchandising", desc: "From forecast to frontline — we drive fashion forward." },
                { icon: Layers, title: "Production &\nQuality Control", desc: "Tested, trusted and truly impeccable." },
                { icon: Truck, title: "Global Logistics\n& Delivery", desc: "Smart logistics, global reach. On-time delivery." }
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="h-16 w-16 rounded-full border border-gold/50 bg-[#0a1628] flex items-center justify-center text-gold mb-6 relative z-10 shadow-lg">
                    <step.icon className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <h4 className="text-[0.65rem] font-bold text-white mb-2 whitespace-pre-line leading-tight uppercase tracking-wider">{step.title}</h4>
                  <p className="text-[0.6rem] text-white/60 leading-relaxed font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Expertise */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[1rem] font-black uppercase tracking-widest text-navy">Product Expertise</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {productExpertise.map((p) => (
              <div key={p.title} className="flex flex-col text-center group">
                <div className="w-full aspect-[4/5] overflow-hidden mb-5 rounded-sm bg-gray-100 shadow-sm">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-[0.75rem] font-bold text-navy mb-1.5 uppercase tracking-wide">{p.title}</h3>
                <p className="text-[0.6rem] text-muted-foreground mb-4 font-medium">{p.text}</p>
                <Link to="/products" className="text-[0.6rem] font-bold text-gold uppercase tracking-wider flex items-center justify-center gap-1 group-hover:text-navy transition-colors">
                  Learn More <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainable Sourcing */}
      <section className="bg-[#f4f7f6]">
        <div className="flex flex-col lg:flex-row items-stretch min-h-[400px]">
          <div className="lg:w-[35%]">
            <img src={sustainabilityImg} className="w-full h-[300px] lg:h-full object-cover" alt="Sustainable Sourcing" />
          </div>
          <div className="lg:w-[65%] py-16 px-8 lg:px-16 flex flex-col justify-center">
            <h2 className="text-xl lg:text-[1.35rem] font-black text-[#2d4a22] uppercase tracking-wide mb-4">
              Sustainable Sourcing. Responsible Growth.
            </h2>
            <p className="text-[0.75rem] text-muted-foreground font-medium mb-8 max-w-xl leading-relaxed">
              We offer a wide range of sustainable and certified fabrics and work with ethical manufacturing partners. Our compliance includes:
            </p>
            <div className="flex flex-wrap items-center gap-6 lg:gap-10 mb-10 opacity-70 grayscale hover:grayscale-0 transition-all duration-300 select-none">
              <div className="text-xl font-black tracking-tighter text-[#1b4332]">GOTS</div>
              <div className="text-xl font-black tracking-widest text-[#2d6a4f]">BCI</div>
              <div className="text-xl font-bold tracking-tight text-[#40916c]">GRS</div>
              <div className="text-lg font-bold tracking-tighter text-gray-700 border-2 border-gray-700 px-2 rounded-sm">OEKO-TEX®</div>
              <div className="text-lg font-black tracking-widest text-[#1b4332]">Higg Index</div>
            </div>
            <div>
              <Link to="/sustainability" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white bg-[#3a5a40] px-7 py-3.5 hover:bg-[#2d4a22] transition-colors rounded-sm shadow-sm">
                Explore Our Sustainability <Leaf className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <div className="py-16 bg-white border-b border-gray-100 relative">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8 text-center relative">
          <h2 className="text-[0.8rem] font-black uppercase tracking-widest text-navy mb-10">Trusted By Global Retailers & Brands</h2>
          <div className="flex items-center justify-between gap-4">
            <button className="hidden md:flex h-10 w-10 items-center justify-center text-gray-400 hover:text-navy transition-colors shrink-0">
              <ChevronLeft className="h-6 w-6 stroke-[1.5]" />
            </button>
            <div className="flex flex-nowrap overflow-x-auto [&::-webkit-scrollbar]:hidden items-center justify-between lg:justify-center gap-8 lg:gap-12 w-full px-4">
              {trustBrands.map((b) => (
                <div key={b} className="flex justify-center items-center shrink-0">
                  {brandLogos[b] || (
                    <span className="text-[1.1rem] font-black tracking-tighter uppercase text-navy">
                      {b}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <button className="hidden md:flex h-10 w-10 items-center justify-center text-gray-400 hover:text-navy transition-colors shrink-0">
              <ChevronRight className="h-6 w-6 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* What Our Partners Say */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[1rem] font-black uppercase tracking-widest text-navy">What Our Partners Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 lg:p-10 border border-gray-100 shadow-sm rounded-sm text-center">
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}
              </div>
              <p className="text-[0.75rem] text-navy italic font-medium leading-relaxed mb-8">
                "NKM Buying Solutions is a reliable and professional partner. Their team understands our needs and always delivers quality products on time."
              </p>
              <p className="text-[0.65rem] font-bold text-navy uppercase tracking-wider">— Global Retail Buyer</p>
            </div>
            <div className="bg-white p-8 lg:p-10 border border-gray-100 shadow-sm rounded-sm text-center">
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}
              </div>
              <p className="text-[0.75rem] text-navy italic font-medium leading-relaxed mb-8">
                "Excellent communication, strong quality control and great product development support. Highly recommended!"
              </p>
              <p className="text-[0.65rem] font-bold text-navy uppercase tracking-wider">— Fashion Brand Partner</p>
            </div>
          </div>
          {/* Pagination dots dummy */}
          <div className="flex justify-center gap-2 mt-8">
            <div className="w-2 h-2 rounded-full bg-gold"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Bar */}
      <section className="bg-[#051121] py-8 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-[0.8rem] font-black uppercase tracking-widest text-white mb-1">Looking For A Reliable Global Sourcing Partner?</h2>
            <p className="text-[0.65rem] text-white/70 font-medium">Let's build your next collection together.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-navy bg-gold px-6 py-3 hover:bg-gold/90 transition-colors rounded-sm">
              Schedule Consultation
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white border border-white/30 px-6 py-3 hover:bg-white/10 transition-colors rounded-sm">
              Contact Us <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}
