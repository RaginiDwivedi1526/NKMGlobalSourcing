import { Fragment } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Leaf,
  Users,
  Globe,
  HeartHandshake,
  ClipboardCheck,
  FileCheck,
  Factory,
  Search,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  Shirt,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Section, SectionHeading, GoldButton, OutlineButton } from "@/components/blocks";
import sustainImg from "@/assets/sustainability.jpg";
import sustainCardImg from "@/assets/sustainability_card.png";
import handsPlantImg from "@/assets/hands_plant.png";
import handsGlobeImg from "@/assets/hands_globe.png";

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title: "Sustainability | NKM Global Sourcing" },
      {
        name: "description",
        content:
          "Sustainability is integrated into every stage of NKM's sourcing process — working with partners certified to GOTS, GRS, BCI, OEKO-TEX, Fairtrade and more.",
      },
      { property: "og:title", content: "Sustainability | NKM Global Sourcing" },
      { property: "og:description", content: "Responsible, certified and ethical sourcing for a better future." },
    ],
  }),
  component: Sustainability,
});

const pillars = [
  { icon: Leaf, label: "Responsible Sourcing" },
  { icon: Users, label: "Ethical Manufacturing" },
  { icon: Globe, label: "Environmental Stewardship" },
  { icon: HeartHandshake, label: "Social Responsibility" },
];

const stats = [
  { icon: Leaf, value: "25+", label: "Years of Experience" },
  { icon: Globe, value: "20+", label: "Countries Served" },
  { icon: Shirt, value: "1000+", label: "Products Developed Responsibly" },
  { icon: ShieldCheck, value: "95%", label: "Compliance Rate" },
  { icon: FileCheck, value: "100%", label: "Certified Supplier Screening" },
];

const materials = [
  { name: "GOTS", desc: "Global Organic Textile Standard ensuring environmental and social responsibility." },
  { name: "OCS", desc: "Organic Content Standard verifies organically grown material." },
  { name: "GRS", desc: "Global Recycled Standard ensuring recycled materials meet strict criteria." },
  { name: "BCI", desc: "Better Cotton Initiative supporting sustainable cotton farming globally." },
  { name: "CMIA", desc: "Cotton Made In Africa improving livelihoods of African cotton farmers." },
  { name: "OEKO-TEX® Standard 100", desc: "Ensures products are safe from harmful substances and safe for human use." },
  { name: "TENCEL", desc: "Sustainably sourced fibers made from responsibly managed forests." },
  { name: "LENZING™ ECOVERO™", desc: "Environmentally responsible viscose fibers with lower impact." },
  { name: "Livaeco™", desc: "Recycled cotton and wood-based fiber innovation supporting circular fashion." },
];

const materialLogos: Record<string, React.ReactNode> = {
  GOTS: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="#0F5132" />
      <circle cx="50" cy="50" r="38" stroke="white" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M50 25 C45 25, 42 28, 38 31 C35 34, 30 38, 28 41 C27 43, 29 44, 32 43 C34 42, 38 39, 38 39 L38 65 C38 68, 40 70, 44 70 L56 70 C60 70, 62 68, 62 65 L62 39 C62 39, 66 42, 68 43 C71 44, 73 43, 72 41 C70 38, 65 34, 62 31 C58 28, 55 25, 50 25 Z" fill="white" />
      <path d="M44 25 C44 29, 56 29, 56 25 Z" fill="#0F5132" />
      <path d="M22 50 C22 65, 35 78, 50 78 C65 78, 78 65, 78 50" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  OCS: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="#1b4332" />
      <circle cx="50" cy="50" r="39" stroke="#52b788" strokeWidth="2" />
      <path d="M50 70 C50 50, 42 40, 35 45 C45 35, 50 45, 50 55 C50 40, 58 32, 65 37 C57 32, 50 40, 50 70 Z" fill="#52b788" />
      <path d="M50 70 L50 35" stroke="#52b788" strokeWidth="2" />
      <path d="M25 50 A25 25 0 0 1 75 50" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <text x="50" y="80" fill="white" fontSize="8" fontWeight="bold" textAnchor="middle" letterSpacing="1">OCS</text>
    </svg>
  ),
  GRS: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="#f0f7f4" stroke="#0077b6" strokeWidth="1.5" />
      <path d="M50 20 A30 30 0 0 1 80 50 L70 50 A20 20 0 0 0 50 30 Z" fill="#0077b6" />
      <path d="M85 45 L80 55 L70 48 Z" fill="#0077b6" />
      <path d="M80 50 A30 30 0 0 1 50 80 L50 70 A20 20 0 0 0 70 50 Z" fill="#0096c7" />
      <path d="M55 85 L45 80 L52 70 Z" fill="#0096c7" />
      <path d="M50 80 A30 30 0 0 1 20 50 L30 50 A20 20 0 0 0 50 70 Z" fill="#03045e" />
      <path d="M15 55 L20 45 L30 52 Z" fill="#03045e" />
      <text x="50" y="53" fill="#03045e" fontSize="9" fontWeight="bold" textAnchor="middle">GRS</text>
    </svg>
  ),
  BCI: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="25" width="90" height="50" rx="6" fill="#2d6a4f" />
      <text x="50" y="58" fill="white" fontSize="26" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">BCI</text>
      <text x="50" y="70" fill="#95d5b2" fontSize="5" fontWeight="bold" textAnchor="middle" letterSpacing="0.2">BETTER COTTON</text>
    </svg>
  ),
  CMIA: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="#a01a26" />
      <path d="M50 25 C45 25, 40 30, 40 36 C40 40, 43 42, 45 44 C41 46, 38 50, 38 55 C38 60, 42 63, 47 64 L50 75 L53 64 C58 63, 62 60, 62 55 C62 50, 59 46, 55 44 C57 42, 60 40, 60 36 C60 30, 55 25, 50 25 Z" fill="white" />
      <circle cx="50" cy="36" r="3" fill="#a01a26" />
      <circle cx="45" cy="55" r="3" fill="#a01a26" />
      <circle cx="55" cy="55" r="3" fill="#a01a26" />
      <text x="50" y="85" fill="white" fontSize="8" fontWeight="bold" textAnchor="middle">CMIA</text>
    </svg>
  ),
  "OEKO-TEX® Standard 100": (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="25" cy="40" r="5" fill="#ca8a04" />
      <circle cx="25" cy="29" r="4" fill="#eab308" />
      <circle cx="25" cy="51" r="4" fill="#eab308" />
      <circle cx="14" cy="40" r="4" fill="#eab308" />
      <circle cx="36" cy="40" r="4" fill="#eab308" />
      <circle cx="17" cy="32" r="4" fill="#eab308" />
      <circle cx="33" cy="48" r="4" fill="#eab308" />
      <circle cx="17" cy="48" r="4" fill="#eab308" />
      <circle cx="33" cy="32" r="4" fill="#eab308" />
      <text x="58" y="32" fill="#3f3f46" fontSize="9" fontWeight="bold" fontFamily="sans-serif">OEKO-TEX®</text>
      <text x="58" y="43" fill="#ca8a04" fontSize="7.5" fontWeight="bold" fontFamily="sans-serif">STANDARD 100</text>
      <text x="58" y="53" fill="#71717a" fontSize="6.5" fontFamily="sans-serif">Confidence in Textiles</text>
    </svg>
  ),
  TENCEL: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M25 45 C25 35, 38 22, 38 22 C38 22, 51 35, 51 45 C51 52, 45 58, 38 58 C31 58, 25 52, 25 45 Z" fill="#0077b6" />
      <path d="M38 22 C38 22, 41 35, 34 45 C30 50, 34 54, 38 54" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <text x="60" y="48" fill="#0077b6" fontSize="13" fontWeight="900" fontFamily="sans-serif">TENCEL</text>
    </svg>
  ),
  "LENZING™ ECOVERO™": (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 140 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 40 C12 28, 24 24, 32 28 C36 30, 32 40, 24 44 C16 48, 12 44, 12 40 Z" fill="#2d6a4f" />
      <path d="M20 44 C20 35, 28 31, 36 35 C40 37, 36 47, 28 51 C20 55, 20 51, 20 44 Z" fill="#52b788" />
      <text x="58" y="38" fill="#1b4332" fontSize="9" fontWeight="bold" fontFamily="sans-serif">LENZING™</text>
      <text x="58" y="50" fill="#2d6a4f" fontSize="10.5" fontWeight="bold" fontFamily="sans-serif">ECOVERO™</text>
    </svg>
  ),
  "Livaeco™": (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="44" stroke="#d4af37" strokeWidth="2.5" />
      <path d="M50 72 L50 45 M50 45 C45 40, 40 45, 35 40 C45 35, 50 45, 50 45 C50 45, 55 35, 65 40 C60 45, 55 40, 50 45 Z" fill="#2d6a4f" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="50" cy="32" r="6" fill="#2d6a4f" />
      <circle cx="40" cy="38" r="5" fill="#52b788" />
      <circle cx="60" cy="38" r="5" fill="#52b788" />
      <text x="50" y="85" fill="#d4af37" fontSize="8" fontWeight="bold" textAnchor="middle">Livaeco™</text>
    </svg>
  ),
};

const getLogo = (name: string) => {
  if (name.includes("GOTS")) return materialLogos.GOTS;
  if (name.includes("OCS")) return materialLogos.OCS;
  if (name.includes("GRS")) return materialLogos.GRS;
  if (name.includes("BCI")) return materialLogos.BCI;
  if (name.includes("CMIA")) return materialLogos.CMIA;
  if (name.includes("OEKO-TEX")) return materialLogos["OEKO-TEX® Standard 100"];
  if (name.includes("TENCEL")) return materialLogos.TENCEL;
  if (name.includes("LENZING") || name.includes("ECOVERO")) return materialLogos["LENZING™ ECOVERO™"];
  if (name.includes("Livaeco")) return materialLogos["Livaeco™"];
  return <Leaf className="h-6 w-6" />;
};


const compliance = [
  { name: "BSCI", desc: "Business Social Compliance Initiative promoting ethical working conditions." },
  { name: "Sedex", desc: "Supplier Ethical Data Exchange for responsible business practices." },
  { name: "SA 8000", desc: "Leading social certification standard for workplaces." },
  { name: "ISO 9001", desc: "International quality management standard ensuring excellence." },
  { name: "Higg Index", desc: "Industry-leading sustainability measurement framework." },
  { name: "Disney FAMA", desc: "Factory Authorization and Merchandise Approval compliance." },
];

const complianceLogos: Record<string, React.ReactNode> = {
  BSCI: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M25 25 C25 25, 45 18, 45 18 C45 18, 65 25, 65 25 L65 48 C65 58, 45 68, 45 68 C45 68, 25 58, 25 48 Z" fill="#6c757d" />
      <path d="M35 42 L42 49 L55 35" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="88" y="46" fill="#343a40" fontSize="15" fontWeight="900" fontFamily="sans-serif">BSCI</text>
    </svg>
  ),
  Sedex: (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="44" fill="#a81a3d" />
      <text x="50" y="58" fill="white" fontSize="21" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">Sedex</text>
      <circle cx="50" cy="74" r="3" fill="white" />
    </svg>
  ),
  "SA 8000": (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="44" stroke="#003566" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="32" stroke="#0077b6" strokeWidth="1.5" />
      <ellipse cx="50" cy="50" rx="32" ry="12" stroke="#0077b6" strokeWidth="1.5" />
      <line x1="50" y1="6" x2="50" y2="94" stroke="#0077b6" strokeWidth="1.5" />
      <line x1="6" y1="50" x2="94" y2="50" stroke="#0077b6" strokeWidth="1.5" />
      <text x="50" y="82" fill="#003566" fontSize="7" fontWeight="bold" textAnchor="middle">SA 8000</text>
    </svg>
  ),
  "ISO 9001": (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="#1d3557" />
      <circle cx="50" cy="50" r="32" stroke="white" strokeWidth="2" />
      <text x="50" y="44" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ISO</text>
      <text x="50" y="58" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">9001</text>
      <path d="M30 75 L70 75" stroke="#457b9d" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  "Higg Index": (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M25 45 C25 35, 38 25, 38 25 C38 25, 51 35, 51 45 C51 52, 45 58, 38 58 C31 58, 25 52, 25 45 Z" fill="#212529" />
      <path d="M38 25 C38 25, 41 38, 34 47" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <text x="58" y="38" fill="#212529" fontSize="13" fontWeight="900" fontFamily="sans-serif">Higg</text>
      <text x="58" y="52" fill="#495057" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Index</text>
    </svg>
  ),
  "Disney FAMA": (
    <svg className="w-full h-full max-h-[90px]" viewBox="0 0 140 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="28" cy="45" r="13" fill="black" />
      <circle cx="16" cy="30" r="8" fill="black" />
      <circle cx="40" cy="30" r="8" fill="black" />
      <text x="58" y="36" fill="black" fontSize="10.5" fontWeight="900" fontFamily="sans-serif">Disney®</text>
      <text x="58" y="50" fill="#a01a26" fontSize="11" fontWeight="extrabold" fontFamily="sans-serif">FAMA</text>
      <text x="58" y="60" fill="#6c757d" fontSize="6.5" fontFamily="sans-serif">Compliance</text>
    </svg>
  ),
};

const getComplianceLogo = (name: string) => {
  if (name.includes("BSCI")) return complianceLogos.BSCI;
  if (name.includes("Sedex")) return complianceLogos.Sedex;
  if (name.includes("SA 8000")) return complianceLogos["SA 8000"];
  if (name.includes("ISO 9001")) return complianceLogos["ISO 9001"];
  if (name.includes("Higg")) return complianceLogos["Higg Index"];
  if (name.includes("Disney")) return complianceLogos["Disney FAMA"];
  return <Leaf className="h-6 w-6" />;
};


const process = [
  { icon: Users, label: "Supplier Qualification" },
  { icon: ClipboardCheck, label: "Compliance Verification" },
  { icon: FileCheck, label: "Material Certification Validation" },
  { icon: Factory, label: "Production Monitoring" },
  { icon: Search, label: "Quality & Sustainability Audits" },
  { icon: RefreshCw, label: "Continuous Improvement" },
];

const greener = [
  "Reduce Environmental Impact",
  "Use Sustainable Raw Materials",
  "Promote Ethical Labor Practices",
  "Build Transparent Supply Chains",
  "Create Shared Value for All",
];

function Sustainability() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute inset-0">
          <img src={sustainImg} alt="Sustainable sourcing" className="h-full w-full object-cover" loading="lazy" width={1400} height={900} />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-[#0c1f17]/90 to-[#050f0c]/60" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <h1 className="text-3xl font-extrabold leading-[1.1] md:text-5xl lg:text-6xl text-white uppercase tracking-tight">
                <span className="text-gold">Sustainable</span> Sourcing <br /> For A Better Future
              </h1>
              <span className="mt-5 block h-1 w-16 rounded-full bg-gold" />
              <p className="mt-6 text-navy-foreground/90 text-sm md:text-base leading-relaxed">
                At NKM Buying Solutions, sustainability is not a trend. It is embedded into every sourcing
                decision, every manufacturing partnership, and every product we help bring to market.
              </p>
              <p className="mt-4 text-navy-foreground/80 text-sm md:text-base leading-relaxed">
                We work with globally certified factories, sustainable materials, and responsible production
                practices to help brands achieve their environmental and social responsibility goals.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <GoldButton to="/sustainability">Explore Certifications</GoldButton>
                <OutlineButton to="/contact">Talk To Our Team</OutlineButton>
              </div>
            </div>
            {/* Right Column: Card Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-navy-deep/20 p-3.5 backdrop-blur shadow-card">
                <img
                  src={sustainCardImg}
                  alt="Sustainable fashion spool sprout"
                  className="w-full h-auto object-cover rounded-xl shadow-soft"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars bar */}
      <section className="border-b border-border bg-navy-deep py-4 text-navy-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-5 lg:px-8">
          {pillars.map((p) => (
            <div key={p.label} className="flex items-center gap-2.5">
              <p.icon className="h-4 w-4 text-gold stroke-[1.5]" />
              <span className="text-xs font-bold tracking-wide uppercase">{p.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Commitment + stats */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading
            center={false}
            eyebrow="Our Commitment To A Sustainable World"
            title={<span>Building <span className="text-[#1b4332]">Responsible</span> Supply Chains</span>}
            subtitle="We integrate sustainability into every step of our sourcing process to create long-term value for our clients, communities and the planet."
          />
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => (
              <div key={s.label} className="text-center flex flex-col items-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-[#1b4332] mb-3">
                  <s.icon className="h-5 w-5 stroke-[1.5]" />
                </span>
                <p className="text-2xl font-extrabold text-foreground md:text-3xl tracking-tight">{s.value}</p>
                <p className="mt-1.5 text-[0.68rem] font-semibold text-muted-foreground leading-normal max-w-[125px]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Materials */}
      <section className="bg-[#fbfbfb] py-16 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* Custom Heading with horizontal lines */}
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-12">
            <div className="h-[1px] bg-border flex-grow max-w-[250px]" />
            <h2 className="text-[0.8rem] md:text-sm font-extrabold uppercase tracking-[0.25em] text-muted-foreground text-center">
              SUSTAINABLE MATERIALS WE SOURCE
            </h2>
            <div className="h-[1px] bg-border flex-grow max-w-[250px]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
            {materials.map((m) => (
              <div
                key={m.name}
                className="flex flex-col items-center text-center bg-white border border-gray-100/90 rounded-lg p-3 py-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Logo wrapper */}
                <div className="h-28 w-full flex items-center justify-center p-2">
                  {getLogo(m.name)}
                </div>
                {/* Title */}
                <h3 className="font-bold text-[0.65rem] md:text-[0.7rem] mt-4 text-[#1b4332] tracking-wide min-h-[32px] flex items-center justify-center leading-tight">
                  {m.name}
                </h3>
                {/* Description */}
                <p className="text-[0.6rem] text-muted-foreground mt-2 leading-relaxed font-medium">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <Section tone="navy">
        <SectionHeading
          title={<span className="text-gold uppercase tracking-wider">Our Compliance & Audit Standards</span>}
          subtitle="We work with manufacturing partners that meet internationally recognized social, environmental and operational compliance requirements."
          light
        />
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {compliance.map((c) => (
            <div
              key={c.name}
              className="flex flex-col items-center text-center bg-white border border-navy-foreground/10 rounded-lg p-4 py-6 shadow-soft"
            >
              {/* Logo wrapper */}
              <div className="h-24 w-full flex items-center justify-center p-2">
                {getComplianceLogo(c.name)}
              </div>
              {/* Title */}
              <h3 className="font-bold text-xs md:text-sm mt-4 text-[#1b4332] tracking-wide min-h-[32px] flex items-center justify-center leading-tight">
                {c.name}
              </h3>
              {/* Description */}
              <p className="text-[0.68rem] text-muted-foreground mt-2 leading-relaxed font-medium">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* Custom Heading with horizontal lines */}
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-16">
            <div className="h-[1px] bg-border flex-grow max-w-[250px]" />
            <h2 className="text-[0.8rem] md:text-sm font-extrabold uppercase tracking-[0.25em] text-muted-foreground text-center">
              OUR SUSTAINABLE SOURCING PROCESS
            </h2>
            <div className="h-[1px] bg-border flex-grow max-w-[250px]" />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 max-w-5xl mx-auto">
            {process.map((p, i) => (
              <Fragment key={p.label}>
                <div className="flex flex-col items-center text-center group max-w-[150px] w-full">
                  <div className="h-16 w-16 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-colors group-hover:border-[#1b4332] group-hover:text-[#1b4332] duration-300">
                    <p.icon className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <p className="mt-4 text-xs font-bold text-foreground leading-tight tracking-wide min-h-[32px] flex items-center justify-center">
                    {p.label}
                  </p>
                </div>
                {i < process.length - 1 && (
                  <div className="hidden md:flex items-center justify-center flex-grow">
                    {/* Horizontal Arrow line */}
                    <svg className="w-full max-w-[60px] h-6 text-gray-300" viewBox="0 0 60 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="12" x2="52" y2="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                      <path d="M48 7 L53 12 L48 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Impact cards */}
      <Section tone="muted">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Card 1: Our Impact */}
          <div className="rounded-2xl bg-navy text-navy-foreground shadow-card flex flex-col justify-between overflow-hidden">
            <div className="p-8 pb-4">
              <h3 className="text-xs font-bold tracking-wider text-gold uppercase">Our Impact</h3>
              <p className="mt-4 text-sm text-navy-foreground/80 leading-relaxed font-medium">
                We are committed to creating a positive impact through responsible sourcing, ethical manufacturing and environmental stewardship.
              </p>
              <a href="/about" className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold text-gold border border-gold/30 rounded-full px-4 py-2 hover:bg-gold hover:text-navy-deep transition-all duration-300">
                LEARN MORE ABOUT OUR IMPACT &rarr;
              </a>
            </div>
            <img src={handsPlantImg} alt="Our impact sprout" className="w-full h-44 object-cover mt-4" />
          </div>

          {/* Card 2: Message from NKM */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-soft flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">A Message From NKM</h3>
              <div className="mt-5 text-[1.4rem] font-serif text-[#1b4332] font-black leading-none opacity-20">&ldquo;</div>
              <p className="text-[0.88rem] text-muted-foreground leading-relaxed italic font-medium -mt-2">
                At NKM Buying Solutions, sustainability is not simply about meeting standards. It is about
                creating long-term value for our clients, our manufacturing partners, our communities and
                the planet. We believe responsible sourcing is the foundation of future business success.
              </p>
              <div className="text-right text-[1.4rem] font-serif text-[#1b4332] font-black leading-none opacity-20">&rdquo;</div>
            </div>
            <div className="mt-4 relative z-10">
              <p className="text-sm font-bold text-foreground">— Neeraj Kumar Malhotra</p>
              <p className="text-xs text-muted-foreground font-semibold mt-0.5">CEO & Founder</p>
            </div>
            {/* Decorative leaf branch SVG */}
            <div className="absolute right-2 bottom-4 text-green-100/50 pointer-events-none">
              <svg className="w-24 h-24" viewBox="0 0 100 100" fill="currentColor">
                <path d="M10 90 C30 75, 40 60, 45 40 C35 48, 25 50, 20 45 C35 35, 42 25, 45 10 C50 25, 48 38, 42 45 C55 35, 68 30, 75 25 C65 38, 55 45, 48 48 C60 48, 75 48, 85 45 C70 58, 58 60, 48 60 C55 72, 60 85, 62 90 C50 82, 42 72, 40 62 Z" />
              </svg>
            </div>
          </div>

          {/* Card 3: Greener Tomorrow */}
          <div className="rounded-2xl bg-[#0b2416] text-white shadow-card flex flex-col justify-between overflow-hidden relative">
            <div className="p-8 z-10">
              <h3 className="text-xs font-bold tracking-wider text-gold uppercase">Working Towards A Greener Tomorrow</h3>
              <ul className="mt-6 space-y-3.5">
                {greener.map((g) => (
                  <li key={g} className="flex items-start gap-2.5 text-xs font-semibold text-white/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end relative h-36">
              <img src={handsGlobeImg} alt="Greener tomorrow globe" className="absolute right-0 bottom-0 w-48 h-auto object-contain max-h-[144px]" />
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-navy py-12 text-navy-foreground border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between px-5 lg:px-8">
          <div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-wide">
              Let's Build A <span className="text-gold">Better Future</span>, Together
            </h2>
            <p className="mt-2 text-xs md:text-sm text-navy-foreground/75 font-medium">
              Partner with NKM Buying Solutions and source responsibly for a better planet and a stronger tomorrow.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 items-center shrink-0">
            <GoldButton to="/contact">Schedule Consultation</GoldButton>
            <OutlineButton to="/contact">Request Sustainability Assessment</OutlineButton>
          </div>
        </div>
      </section>
    </Layout>
  );
}