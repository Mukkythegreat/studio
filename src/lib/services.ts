import { SolarPanel, Camera, Tv, AirVent, Zap, Home, KeyRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Solar & Inverter",
    description: "Expert installation and repair of solar panels and inverter systems for clean, reliable energy.",
    icon: SolarPanel,
  },
  {
    title: "CCTV Installation",
    description: "Enhance your security with our professional CCTV camera installation for homes and businesses.",
    icon: Camera,
  },
  {
    title: "DSTV Installation",
    description: "Quick and reliable DSTV setup, ensuring you get the best signal and viewing experience.",
    icon: Tv,
  },
  {
    title: "Air Conditioner Services",
    description: "Comprehensive AC services, including drawing, installation, and maintenance for all unit types.",
    icon: AirVent,
  },
  {
    title: "Electrical Services",
    description: "Full-range electrical solutions from wiring and planning to complete system drawings.",
    icon: Zap,
  },
  {
    title: "Smart Home Automation",
    description: "Transform your living space with our cutting-edge smart home automation solutions.",
    icon: Home,
  },
  {
    title: "Access Control & Intercom",
    description: "Secure your premises with modern access control and intercom systems for seamless communication.",
    icon: KeyRound,
  },
];
