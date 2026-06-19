import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/nkm-logo.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  // Since we now use an image logo, the variant might just change opacity or a wrapper class if needed.
  // For now we'll just render the image. If the image is dark, it might need a white background or filter on dark headers.
  return (
    <Link to="/" className="group flex flex-col leading-none">
      <img 
        src={logoImg} 
        alt="NKM Global Sourcing" 
        className="h-10 lg:h-12 w-auto object-contain"
      />
    </Link>
  );
}