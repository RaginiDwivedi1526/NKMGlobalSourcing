import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Globe2, Leaf, Truck, ArrowRight, ShieldCheck, Settings, CheckCircle } from "lucide-react";

import womens from "@/assets/womens.jpg";
import mens from "@/assets/mens.jpg";
import kids from "@/assets/kids.jpg";
import home from "@/assets/home-textiles.jpg";
import leather from "@/assets/leather.jpg";
import pets from "@/assets/pets.jpg";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | NKM Global Sourcing" },
      {
        name: "description",
        content:
          "Product categories sourced by NKM: women's wear, men's wear, kids wear, home textiles, leather products and pet collection.",
      },
      { property: "og:title", content: "Products | NKM Global Sourcing" },
      { property: "og:description", content: "Explore the product categories we source for global brands." },
    ],
  }),
  component: Products,
});

// Custom Icons for Category grid
const HangerIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 8l-8 7h16l-8-7z" />
    <path d="M12 8V5c0-1.66 1.34-3 3-3" />
  </svg>
);

const TshirtIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.47a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.47a2 2 0 00-1.34-2.23z" />
  </svg>
);

const KidsIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 20V10M6 20V10" />
    <path d="M4 10h16" />
    <path d="M12 10v10" />
    <path d="M8 10V6a2 2 0 012-2h4a2 2 0 012 2v4" />
  </svg>
);

const HomeIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18" />
    <path d="M9 21V9" />
  </svg>
);

const LeatherIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 8l2-4h12l2 4v8l-2 4H6l-2-4V8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const PetIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 14c-2.5 0-4.5 2-4.5 4.5S9.5 23 12 23s4.5-2 4.5-4.5S14.5 14 12 14z" />
    <path d="M5.5 15C3.57 15 2 13.43 2 11.5S3.57 8 5.5 8 9 9.57 9 11.5 7.43 15 5.5 15zM18.5 15c1.93 0 3.5-1.57 3.5-3.5S20.43 8 18.5 8 15 9.57 15 11.5s1.57 3.5 3.5 3.5zM12 8c1.66 0 3-1.34 3-3S13.66 2 12 2 9 3.34 9 5s1.34 3 3 3z" />
  </svg>
);

const categories = [
  { img: womens, icon: HangerIcon, title: "WOMEN'S WEAR", text: "Trend-driven collections crafted for modern women across global markets." },
  { img: mens, icon: TshirtIcon, title: "MEN'S WEAR", text: "Quality, comfort and style combined to meet the evolving needs of men worldwide." },
  { img: kids, icon: KidsIcon, title: "KIDS WEAR", text: "Safe, stylish and durable apparel designed for kids of all ages." },
  { img: home, icon: HomeIcon, title: "HOME TEXTILES", text: "Premium bedding, cushions, linen and lifestyle textiles for beautiful living." },
  { img: leather, icon: LeatherIcon, title: "LEATHER PRODUCTS", text: "High-quality leather garments and accessories crafted with expertise and precision." },
  { img: pets, icon: PetIcon, title: "PET COLLECTION", text: "Comfort-driven and innovative products for pets and their loving families." },
];

function getIconForCategory(title: string) {
  if (title.toLowerCase().includes("men") && !title.toLowerCase().includes("women")) return TshirtIcon;
  if (title.toLowerCase().includes("kid")) return KidsIcon;
  if (title.toLowerCase().includes("home")) return HomeIcon;
  if (title.toLowerCase().includes("leather")) return LeatherIcon;
  if (title.toLowerCase().includes("pet")) return PetIcon;
  return HangerIcon;
}

function Products() {
  const [dbProducts, setDbProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (data.products && data.products.length > 0) {
          setDbProducts(data.products);
        }
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  const displayCategories = dbProducts.length > 0 ? dbProducts : categories;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-[#051121] text-white min-h-[500px] flex items-center overflow-hidden border-b border-gold/20">
        {/* Right side background image */}
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[60%]">
          <img src={heroImg} alt="Our Products" className="w-full h-full object-cover opacity-60 lg:opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051121] via-[#051121]/90 to-[#051121]/20 lg:via-[#051121]/60" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 lg:px-8 w-full">
          <div className="max-w-lg lg:pr-8">
            <h1 className="text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.1]">
              OUR<br />
              <span className="text-gold mt-1 block">PRODUCTS</span>
            </h1>
            <p className="mt-8 text-xl font-bold leading-snug">
              Diverse Categories. Global Standards.<br />
              Exceptional Quality.
            </p>
            <p className="mt-6 text-[0.8rem] text-white/80 leading-relaxed max-w-[400px]">
              At NKM Buying Solutions, we source and deliver a wide range of fashion, lifestyle, home and pet products that meet the dynamic needs of global markets.
            </p>

            <div className="mt-12 flex items-start gap-6 lg:gap-10">
              <div className="flex flex-col gap-3">
                <Globe2 className="h-6 w-6 text-gold" strokeWidth={1.5} />
                <span className="text-[0.65rem] font-bold leading-tight uppercase tracking-wider text-white/90">Global Quality<br/>Assured</span>
              </div>
              <div className="flex flex-col gap-3">
                <Leaf className="h-6 w-6 text-gold" strokeWidth={1.5} />
                <span className="text-[0.65rem] font-bold leading-tight uppercase tracking-wider text-white/90">Ethical & Sustainable<br/>Sourcing</span>
              </div>
              <div className="flex flex-col gap-3">
                <Truck className="h-6 w-6 text-gold" strokeWidth={1.5} />
                <span className="text-[0.65rem] font-bold leading-tight uppercase tracking-wider text-white/90">On-Time<br/>Global Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="py-24 bg-white relative">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-gold/50" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">What We Offer</span>
              <div className="h-[1px] w-12 bg-gold/50" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-navy">
              PRODUCT <span className="text-gold">CATEGORIES</span>
            </h2>
            <p className="mt-5 text-[0.8rem] text-muted-foreground font-medium max-w-[600px] mx-auto leading-relaxed">
              Our product portfolio is designed to serve a wide spectrum of global brands and retailers.
              Each category reflects our commitment to quality, innovation and value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {displayCategories.map((c) => {
              const IconComponent = c.icon || getIconForCategory(c.title);
              return (
              <div key={c.title} className="bg-white border border-gray-100 flex flex-col items-center text-center group shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-full relative h-[280px]">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                  {/* Overlapping Icon Circle */}
                  <div className="absolute left-1/2 -bottom-7 -translate-x-1/2 w-14 h-14 rounded-full bg-navy border-[3px] border-white flex items-center justify-center shadow-sm z-10 group-hover:-translate-y-1 transition-transform duration-300">
                    <IconComponent className="h-6 w-6 text-gold" />
                  </div>
                </div>
                
                <div className="pt-12 pb-8 px-6 flex flex-col flex-grow items-center w-full">
                  <h3 className="text-sm md:text-base font-extrabold uppercase text-navy tracking-[0.1em]">{c.title}</h3>
                  <p className="mt-3 text-[0.75rem] text-muted-foreground leading-relaxed w-full px-2">
                    {c.text}
                  </p>
                  <div className="mt-8 mt-auto">
                    <Link to="/contact" className="inline-flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-widest text-gold border border-gold/40 px-5 py-2.5 hover:bg-gold hover:text-white transition-all duration-300">
                      View Collection <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* Bottom Capabilities Banner */}
      <section className="bg-[#f8f9fa] border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center justify-between">
            
            {/* Left Side: Call to action */}
            <div className="lg:w-1/3 flex-shrink-0 text-center lg:text-left">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold mb-2">
                Our Capabilities
              </p>
              <h2 className="text-2xl lg:text-3xl font-black text-navy leading-[1.1] mb-6">
                End-to-End Sourcing.<br/>Unmatched Excellence.
              </h2>
              <Link to="/about" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-white bg-navy px-6 py-3 hover:bg-navy-deep transition-colors duration-300 rounded-sm">
                Know More About Us <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* Right Side: Features Grid */}
            <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              
              <div className="flex flex-col items-center text-center">
                <ShieldCheck className="h-7 w-7 text-gold mb-4" strokeWidth={1.5} />
                <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-navy mb-2">Global Sourcing<br/>Network</h4>
                <p className="text-[0.6rem] text-muted-foreground leading-relaxed">Strong relationships with verified suppliers across key manufacturing hubs.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <CheckCircle className="h-7 w-7 text-gold mb-4" strokeWidth={1.5} />
                <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-navy mb-2">Quality<br/>Assurance</h4>
                <p className="text-[0.6rem] text-muted-foreground leading-relaxed">Rigorous quality checks at every stage to ensure global compliance.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <Settings className="h-7 w-7 text-gold mb-4" strokeWidth={1.5} />
                <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-navy mb-2">Custom<br/>Solutions</h4>
                <p className="text-[0.6rem] text-muted-foreground leading-relaxed">Tailored products developed to match your brand's unique needs.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <Truck className="h-7 w-7 text-gold mb-4" strokeWidth={1.5} />
                <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-navy mb-2">Timely<br/>Delivery</h4>
                <p className="text-[0.6rem] text-muted-foreground leading-relaxed">Efficient logistics and on-time delivery across the world.</p>
              </div>

            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}