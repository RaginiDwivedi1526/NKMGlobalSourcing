import { createFileRoute } from "@tanstack/react-router";
import {
  Star,
  ShieldCheck,
  Leaf,
  Recycle,
  Globe,
  TrendingDown,
  Truck,
  Users,
  ClipboardCheck,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Section, SectionHeading, GoldButton, OutlineButton } from "@/components/blocks";
import heroImg from "@/assets/hero.jpg";
import mapImg from "@/assets/map.png";
import womensImg from "@/assets/womens.jpg";
import leatherImg from "@/assets/leather.jpg";
import kidsImg from "@/assets/kids.jpg";
import homeTextilesImg from "@/assets/home-textiles.jpg";
import aboutImg from "@/assets/about.jpg";
import petsImg from "@/assets/pets.jpg";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients | NKM Global Sourcing" },
      {
        name: "description",
        content:
          "For over two decades NKM Buying Solutions has partnered with leading global retailers and fashion brands to deliver reliable sourcing solutions.",
      },
      { property: "og:title", content: "Clients | NKM Global Sourcing" },
      { property: "og:description", content: "Trusted by leading global brands and retailers." },
    ],
  }),
  component: Clients,
});

const clients = [
  "Ashley Stewart",
  "AVON",
  "TJ Maxx",
  "HSN",
  "Ashro",
  "Ross",
  "Vigoss",
  "Ruby Lane",
  "Cover Story",
  "Especially Yours",
  "Cititrends",
  "DD's Discounts",
  "Burlington",
  "FBB",
];

const clientLogos: Record<string, React.ReactNode> = {
  "Ashley Stewart": (
    <svg className="h-14 max-w-[200px] w-full" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="26" fill="#111" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">ASHLEY</text>
      <path d="M72 13 C68 13, 67 19, 72 23 C76 25, 78 22, 80 20 C82 22, 84 25, 88 23 C93 19, 92 13, 88 13 C84 13, 82 17, 80 19 C78 17, 76 13, 72 13 Z" fill="#d946ef" />
      <text x="96" y="26" fill="#111" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">STEWART</text>
    </svg>
  ),
  AVON: (
    <svg className="h-14 max-w-[160px] w-full" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="60" y="21" fill="#111" fontSize="16" fontWeight="500" letterSpacing="0.25em" textAnchor="middle" fontFamily="Georgia, serif">AVON</text>
    </svg>
  ),
  "TJ Maxx": (
    <svg className="h-14 max-w-[160px] w-full" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="60" y="22" fill="#e11d48" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="'Trebuchet MS', sans-serif" fontStyle="italic">T.j.maxx</text>
    </svg>
  ),
  HSN: (
    <svg className="h-14 w-14" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18" fill="#0284c7" />
      <text x="20" y="26" fill="white" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">HSN</text>
    </svg>
  ),
  Ashro: (
    <svg className="h-14 max-w-[160px] w-full" viewBox="0 0 120 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="4" width="110" height="28" stroke="#111" strokeWidth="1.5" />
      <text x="60" y="23" fill="#111" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.15em">ASHRO</text>
    </svg>
  ),
  Ross: (
    <svg className="h-14 max-w-[150px] w-full" viewBox="0 0 110 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="55" y="21" fill="#0284c7" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">ROSS</text>
      <line x1="15" y1="26" x2="95" y2="26" stroke="#0284c7" strokeWidth="2" />
      <line x1="25" y1="30" x2="85" y2="30" stroke="#f97316" strokeWidth="1.5" />
    </svg>
  ),
  Vigoss: (
    <svg className="h-14 max-w-[160px] w-full" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="60" y="21" fill="#0f172a" fontSize="15" fontWeight="900" textAnchor="middle" letterSpacing="0.1em" fontFamily="Georgia, serif">VIGOSS</text>
    </svg>
  ),
  "Ruby Lane": (
    <svg className="h-14 max-w-[170px] w-full" viewBox="0 0 130 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="65" y="20" fill="#222" fontSize="11" fontWeight="700" textAnchor="middle" letterSpacing="0.15em" fontFamily="Georgia, serif">RUBY LANE</text>
    </svg>
  ),
  "Cover Story": (
    <svg className="h-14 max-w-[180px] w-full" viewBox="0 0 140 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="70" y="20" fill="#111" fontSize="12" fontWeight="800" textAnchor="middle" letterSpacing="0.12em" fontFamily="system-ui, sans-serif">COVER STORY</text>
    </svg>
  ),
  "Especially Yours": (
    <svg className="h-14 max-w-[200px] w-full" viewBox="0 0 160 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="80" y="20" fill="#222" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.08em" fontFamily="Georgia, serif">ESPECIALLY YOURS</text>
    </svg>
  ),
  Cititrends: (
    <svg className="h-14 max-w-[180px] w-full" viewBox="0 0 130 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="65" y="22" fill="#111" fontSize="14" fontWeight="900" textAnchor="middle" letterSpacing="0.04em" fontFamily="'Arial Black', sans-serif">CITITRENDS</text>
    </svg>
  ),
  "DD's Discounts": (
    <svg className="h-14 max-w-[170px] w-full" viewBox="0 0 130 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="65" y="16" fill="#c026d3" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="cursive, sans-serif">dd's</text>
      <text x="65" y="28" fill="#16a34a" fontSize="9" fontWeight="900" textAnchor="middle" letterSpacing="0.1em" fontFamily="system-ui, sans-serif">DISCOUNTS</text>
    </svg>
  ),
  Burlington: (
    <svg className="h-14 max-w-[170px] w-full" viewBox="0 0 130 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="65" y="21" fill="#be123c" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="Georgia, serif">Burlington</text>
    </svg>
  ),
  FBB: (
    <svg className="h-14 max-w-[150px] w-full" viewBox="0 0 110 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="55" y="18" fill="#111" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="system-ui, sans-serif">fbb</text>
      <text x="55" y="28" fill="#666" fontSize="5.2" fontWeight="bold" textAnchor="middle" letterSpacing="0.1em" fontFamily="system-ui, sans-serif">FASHION AT BIG BAZAAR</text>
    </svg>
  ),
};

const getClientLogo = (name: string) => {
  return clientLogos[name] || <span className="text-sm font-bold text-foreground/60">{name}</span>;
};

const countriesData = [
  {
    name: "United States",
    flag: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-4 w-4 rounded-full object-cover">
        <circle cx="256" cy="256" r="256" fill="#f0f0f0"/>
        <path d="M512 256c0-35.8-7.4-69.8-20.7-101.1H256v202.1h235.3c13.3-31.2 20.7-65.2 20.7-101z" fill="#d80027"/>
        <path d="M0 256c0 35.8 7.4 69.8 20.7 101.1H256V154.9H20.7C7.4 186.2 0 220.2 0 256z" fill="#d80027"/>
        <path d="M256 0c-40.1 0-78 9.3-112.5 25.8V256h225V25.8C334 9.3 296.1 0 256 0z" fill="#0052b4"/>
        <path d="M256 512c40.1 0 78-9.3 112.5-25.8V256h-225v230.4c34.5 16.5 72.4 25.8 112.5 25.8z" fill="#d80027"/>
        <path fill="#eee" d="M143.5 256h225v-101.1h-225zM143.5 357.1h225V256h-225z"/>
        {/* Simple approximation of US flag for the circular icon */}
        <circle cx="256" cy="256" r="256" fill="none" />
        <g clipPath="url(#us-clip)">
          <rect width="512" height="512" fill="#eee"/>
          <rect y="46.5" width="512" height="46.5" fill="#d80027"/>
          <rect y="139.6" width="512" height="46.5" fill="#d80027"/>
          <rect y="232.7" width="512" height="46.5" fill="#d80027"/>
          <rect y="325.8" width="512" height="46.5" fill="#d80027"/>
          <rect y="418.9" width="512" height="46.5" fill="#d80027"/>
          <rect width="256" height="279.3" fill="#0052b4"/>
          {/* A few stars */}
          <circle cx="50" cy="50" r="10" fill="#eee"/><circle cx="128" cy="50" r="10" fill="#eee"/><circle cx="206" cy="50" r="10" fill="#eee"/>
          <circle cx="89" cy="96" r="10" fill="#eee"/><circle cx="167" cy="96" r="10" fill="#eee"/>
          <circle cx="50" cy="142" r="10" fill="#eee"/><circle cx="128" cy="142" r="10" fill="#eee"/><circle cx="206" cy="142" r="10" fill="#eee"/>
          <circle cx="89" cy="188" r="10" fill="#eee"/><circle cx="167" cy="188" r="10" fill="#eee"/>
          <circle cx="50" cy="234" r="10" fill="#eee"/><circle cx="128" cy="234" r="10" fill="#eee"/><circle cx="206" cy="234" r="10" fill="#eee"/>
        </g>
        <clipPath id="us-clip"><circle cx="256" cy="256" r="256"/></clipPath>
      </svg>
    )
  },
  {
    name: "United Kingdom",
    flag: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-4 w-4 rounded-full object-cover">
        <circle cx="256" cy="256" r="256" fill="#0052b4"/>
        <g clipPath="url(#uk-clip)">
          <path fill="#eee" d="M0 0l512 512M512 0L0 512" stroke="#eee" strokeWidth="60"/>
          <path fill="#d80027" d="M0 0l512 512M512 0L0 512" stroke="#d80027" strokeWidth="20"/>
          <path fill="#eee" d="M256 0v512M0 256h512" stroke="#eee" strokeWidth="80"/>
          <path fill="#d80027" d="M256 0v512M0 256h512" stroke="#d80027" strokeWidth="50"/>
        </g>
        <clipPath id="uk-clip"><circle cx="256" cy="256" r="256"/></clipPath>
      </svg>
    )
  },
  {
    name: "Netherlands",
    flag: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-4 w-4 rounded-full object-cover">
        <g clipPath="url(#nl-clip)">
          <rect width="512" height="512" fill="#eee"/>
          <rect width="512" height="170.7" fill="#d80027"/>
          <rect y="341.3" width="512" height="170.7" fill="#0052b4"/>
        </g>
        <clipPath id="nl-clip"><circle cx="256" cy="256" r="256"/></clipPath>
      </svg>
    )
  },
  {
    name: "Germany",
    flag: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-4 w-4 rounded-full object-cover">
        <g clipPath="url(#de-clip)">
          <rect width="512" height="512" fill="#ffda44"/>
          <rect width="512" height="170.7" fill="#333"/>
          <rect y="170.7" width="512" height="170.7" fill="#d80027"/>
        </g>
        <clipPath id="de-clip"><circle cx="256" cy="256" r="256"/></clipPath>
      </svg>
    )
  },
  {
    name: "France",
    flag: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-4 w-4 rounded-full object-cover">
        <g clipPath="url(#fr-clip)">
          <rect width="512" height="512" fill="#eee"/>
          <rect width="170.7" height="512" fill="#0052b4"/>
          <rect x="341.3" width="170.7" height="512" fill="#d80027"/>
        </g>
        <clipPath id="fr-clip"><circle cx="256" cy="256" r="256"/></clipPath>
      </svg>
    )
  },
  {
    name: "UAE",
    flag: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-4 w-4 rounded-full object-cover">
        <g clipPath="url(#uae-clip)">
          <rect width="512" height="512" fill="#eee"/>
          <rect width="512" height="170.7" fill="#6da544"/>
          <rect y="341.3" width="512" height="170.7" fill="#333"/>
          <rect width="170.7" height="512" fill="#d80027"/>
        </g>
        <clipPath id="uae-clip"><circle cx="256" cy="256" r="256"/></clipPath>
      </svg>
    )
  },
  {
    name: "India",
    flag: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-4 w-4 rounded-full object-cover">
        <g clipPath="url(#in-clip)">
          <rect width="512" height="512" fill="#eee"/>
          <rect width="512" height="170.7" fill="#ff9811"/>
          <rect y="341.3" width="512" height="170.7" fill="#6da544"/>
          <circle cx="256" cy="256" r="60" fill="none" stroke="#0052b4" strokeWidth="10"/>
          <circle cx="256" cy="256" r="15" fill="#0052b4"/>
        </g>
        <clipPath id="in-clip"><circle cx="256" cy="256" r="256"/></clipPath>
      </svg>
    )
  }
];

const advantages = [
  { icon: ShieldCheck, title: "Consistent Product Quality" },
  { icon: Leaf, title: "Ethical Manufacturing Standards" },
  { icon: Recycle, title: "Sustainable Sourcing Solutions" },
  { icon: Globe, title: "Multi-Country Production Network" },
  { icon: TrendingDown, title: "Cost Optimization Expertise" },
  { icon: Truck, title: "Fast Turnaround & Global Delivery" },
  { icon: Users, title: "Dedicated Client Management" },
  { icon: ClipboardCheck, title: "Vendor Audit & Compliance Control" },
];

const stats = [
  { value: "300+", label: "Global Buying Projects" },
  { value: "1000+", label: "Successful Product Developments" },
  { value: "25+", label: "Years Industry Experience" },
  { value: "20+", label: "Countries Served" },
  { value: "95%", label: "Client Retention Rate" },
];

const spotlights = [
  { name: "Ashley Stewart", text: "Leading US fashion retailer serving plus-size women's apparel market.", img: womensImg },
  { name: "TJ Maxx", text: "One of America's largest off-price retail chains known for branded merchandise.", img: leatherImg },
  { name: "AVON", text: "Global beauty and personal care leader operating in over 100 countries.", img: aboutImg },
  { name: "Burlington", text: "Major American retailer focused on value-driven fashion and lifestyle products.", img: homeTextilesImg },
  { name: "Ross Stores", text: "One of the largest off-price retailers in the United States.", img: kidsImg },
  { name: "HSN", text: "Leading television and digital commerce network.", img: petsImg },
];

const industries = [
  "Women's Fashion",
  "Men's Fashion",
  "Kids Wear",
  "Home Textiles",
  "Leather Products",
  "Lifestyle Products",
  "Pet Collections",
  "Private Label Manufacturing",
];

const continents = ["North America", "Europe", "Middle East", "Asia Pacific", "South Asia"];

const testimonials = [
  {
    text: "NKM Buying Solutions consistently delivers quality, transparency and reliability.",
    author: "Global Retail Partner",
  },
  {
    text: "Their sourcing expertise helps us achieve both quality and cost objectives.",
    author: "International Fashion Buyer",
  },
  {
    text: "A trusted sourcing partner with strong compliance and execution capabilities.",
    author: "Global Brand Manager",
  },
];

function Clients() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute inset-0">
          <img src={mapImg} alt="Global retailers" className="h-full w-full object-cover" width={1600} height={900} />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Trusted By</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-[1.05] md:text-5xl">
            Global Retailers, Fashion Brands & Market Leaders
          </h1>
          <span className="mt-5 block h-1 w-16 rounded-full bg-gold" />
          <p className="mt-6 max-w-xl text-navy-foreground/80">
            For more than two decades, NKM Buying Solutions has partnered with some of the world's most
            recognized retailers, fashion labels and lifestyle brands — delivering sourcing excellence,
            quality assurance and supply chain reliability across international markets.
          </p>
          <div className="mt-8">
            <GoldButton to="/contact">Schedule A Consultation</GoldButton>
          </div>
        </div>
      </section>

      {/* Country network bar */}
      <section className="bg-[#050b14] py-5 border-y border-gold/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Our Global Client Network Spans
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-[0.7rem] font-bold text-white tracking-[0.15em] uppercase">
            {countriesData.map((c) => (
              <span key={c.name} className="flex items-center gap-2.5">
                {c.flag}
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Brands grid */}
      <section className="bg-background py-16 border-b border-border/40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* Custom Heading with horizontal lines */}
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-12">
            <div className="h-[1px] bg-border flex-grow max-w-[250px]" />
            <h2 className="text-[0.8rem] md:text-sm font-extrabold uppercase tracking-[0.25em] text-muted-foreground text-center">
              BRANDS THAT TRUST NKM
            </h2>
            <div className="h-[1px] bg-border flex-grow max-w-[250px]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {clients.map((c) => (
              <div
                key={c}
                className="flex items-center justify-center bg-white border border-gray-100 rounded-lg p-5 h-20 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {getClientLogo(c)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive advantage */}
      <section className="bg-navy py-16 lg:py-24 relative overflow-hidden">
        {/* Optional subtle background image on the left */}
        <div className="absolute left-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none">
          <img src={heroImg} alt="" className="w-full h-full object-cover mask-image-to-r" style={{ WebkitMaskImage: 'linear-gradient(to right, black, transparent)' }} />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-10 items-center">
            
            {/* Left side: Heading */}
            <div className="lg:w-1/3 flex-shrink-0">
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] text-white tracking-wide uppercase">
                Beyond Sourcing.<br/>
                We Create <span className="text-gold">Competitive<br/>Advantage.</span>
              </h2>
            </div>

            {/* Right side: 4x2 Grid */}
            <div className="lg:w-2/3 w-full">
              {/* Using a grid with gap-px and bg-gold/20 creates perfect inner borders */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-gold/20 border border-gold/20">
                {advantages.map((a) => (
                  <div key={a.title} className="bg-navy flex flex-col items-center justify-center text-center p-6 sm:p-8 hover:bg-navy-deep transition-colors group">
                    <a.icon className="h-8 w-8 text-gold mb-4 group-hover:scale-110 transition-transform duration-300 stroke-[1.5]" />
                    <p className="text-[0.7rem] sm:text-xs font-semibold text-white/90 leading-snug max-w-[120px]">{a.title}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats */}
      <Section>
        <div className="grid grid-cols-2 items-center gap-8 md:grid-cols-3 lg:grid-cols-6">
          <h2 className="col-span-2 text-2xl font-bold text-foreground md:col-span-3 lg:col-span-1">
            Delivering Results That Matter
          </h2>
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-gold md:text-4xl">{s.value}</p>
              <p className="mt-2 text-xs font-medium text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Client spotlights */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {/* Custom Heading with horizontal lines */}
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-10">
            <div className="h-[1px] bg-gold flex-grow max-w-[150px] relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-gold rotate-45" />
            </div>
            <h2 className="text-[0.8rem] md:text-sm font-extrabold uppercase tracking-[0.25em] text-foreground text-center">
              CLIENT SPOTLIGHTS
            </h2>
            <div className="h-[1px] bg-gold flex-grow max-w-[150px] relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-gold rotate-45" />
            </div>
          </div>

          {/* Cards container with arrows */}
          <div className="relative flex items-center group">
            {/* Left arrow */}
            <button className="absolute left-0 z-10 -ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white shadow-md hover:bg-navy-deep focus:outline-none focus:ring-2 focus:ring-gold transition-colors lg:-ml-12">
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Cards Grid */}
            <div className="w-full overflow-hidden">
              <div className="flex w-full gap-4 overflow-x-auto snap-x snap-mandatory pb-4 hide-scrollbar lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:pb-0">
                {spotlights.map((s) => (
                  <div 
                    key={s.name} 
                    className="relative shrink-0 snap-start w-[240px] sm:w-[280px] lg:w-auto h-[320px] rounded-xl overflow-hidden group/card shadow-sm hover:shadow-md transition-shadow"
                  >
                    <img src={s.img} alt={s.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-[0.95rem] font-bold text-white mb-2">{s.name}</h3>
                      <p className="text-[0.7rem] text-white/80 leading-snug">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right arrow */}
            <button className="absolute right-0 z-10 -mr-4 flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white shadow-md hover:bg-navy-deep focus:outline-none focus:ring-2 focus:ring-gold transition-colors lg:-mr-12">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Pagination dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            <button className="h-2 w-2 rounded-full bg-gold" aria-label="Slide 1" />
            <button className="h-2 w-2 rounded-full bg-gold/30 hover:bg-gold/60 transition-colors" aria-label="Slide 2" />
            <button className="h-2 w-2 rounded-full bg-gold/30 hover:bg-gold/60 transition-colors" aria-label="Slide 3" />
            <button className="h-2 w-2 rounded-full bg-gold/30 hover:bg-gold/60 transition-colors" aria-label="Slide 4" />
            <button className="h-2 w-2 rounded-full bg-gold/30 hover:bg-gold/60 transition-colors" aria-label="Slide 5" />
          </div>
        </div>
      </section>

      {/* Continents + industries */}
      <section className="bg-navy py-14 overflow-hidden border-y border-navy-foreground/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr_1.2fr] items-stretch">
            
            {/* 1. Map Image (Left Only) */}
            <div className="relative hidden lg:block w-full h-full min-h-[220px]">
              <img src={mapImg} alt="Global Map" className="absolute inset-0 w-full h-full object-contain object-left opacity-80 mix-blend-screen" />
            </div>

            {/* 2. Continents List (Middle) */}
            <div>
              <h2 className="text-[0.7rem] font-extrabold uppercase tracking-[0.25em] text-gold mb-7">
                Serving Brands Across Continents
              </h2>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {continents.map((c) => (
                  <div key={c} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/40">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                    </span>
                    <span className="text-[0.8rem] font-bold text-white/90 tracking-wide">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Industries (Right) */}
            <div className="rounded-lg border border-gold/25 bg-navy-deep/60 backdrop-blur-sm p-6">
              <h3 className="text-[0.7rem] font-extrabold uppercase tracking-[0.25em] text-gold mb-5">
                Industries We Serve
              </h3>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-3">
                {industries.map((ind) => (
                  <li key={ind} className="flex items-center gap-2 text-[0.8rem] font-semibold text-white/80">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {ind}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Section>
        <SectionHeading eyebrow="Testimonials" title="What Our Partners Say" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.author} className="rounded-2xl border border-border bg-card p-8 shadow-soft">
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-foreground/90">"{t.text}"</p>
              <p className="mt-5 font-semibold text-foreground">— {t.author}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Join CTA */}
      <section className="relative overflow-hidden bg-navy py-16 text-navy-foreground">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-navy/80" />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Join The Brands That <span className="text-gold">Trust NKM</span>
            </h2>
            <p className="mt-3 max-w-xl text-navy-foreground/75">
              Whether you're launching a new collection, expanding your sourcing network, or looking for
              a reliable manufacturing partner, NKM Buying Solutions is ready to support your growth journey.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <GoldButton to="/contact">Schedule A Consultation</GoldButton>
            <OutlineButton to="/contact">Request A Proposal</OutlineButton>
          </div>
        </div>
      </section>
    </Layout>
  );
}