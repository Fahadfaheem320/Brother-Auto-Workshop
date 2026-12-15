import {
  AirVent,
  BatteryCharging,
  CarFront,
  CircuitBoard,
  Cog,
  Disc3,
  Gauge,
  ScanLine,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  category: string;
};

const workshopImage =
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=960&q=85";
const scannerImage =
  "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=960&q=85";

export const services: Service[] = [
  {
    title: "Car AC Service & Repair",
    description:
      "Cooling-system checks, AC troubleshooting and repair to help restore comfortable cabin temperatures.",
    icon: AirVent,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=960&q=85",
    category: "Comfort",
  },
  {
    title: "Complete Engine Tuning",
    description:
      "Careful engine tune-ups and fuel-system checks to support smooth, dependable everyday driving.",
    icon: Gauge,
    image: workshopImage,
    category: "Engine",
  },
  {
    title: "Computer Diagnosis",
    description:
      "Electronic fault-code checks and system scans to help identify issues before repair work begins.",
    icon: ScanLine,
    image: scannerImage,
    category: "Diagnostics",
  },
  {
    title: "Mechanical Repair",
    description:
      "Practical mechanical inspection and repair for common vehicle concerns, with clear recommendations.",
    icon: Wrench,
    image: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=960&q=85",
    category: "Mechanical",
  },
  {
    title: "EFI & Hybrid Specialist",
    description:
      "EFI troubleshooting and hybrid vehicle checks with attention to the systems specific to your car.",
    icon: BatteryCharging,
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=960&q=85",
    category: "Hybrid",
  },
  {
    title: "Injector Ultrasonic Cleaning",
    description:
      "Injector cleaning service to help address fuel delivery and engine performance concerns.",
    icon: CircuitBoard,
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=960&q=85",
    category: "Fuel system",
  },
  {
    title: "Spark Plug Service",
    description:
      "Spark plug inspection and replacement recommendations based on your vehicle's condition.",
    icon: Sparkles,
    image: workshopImage,
    category: "Engine",
  },
  {
    title: "Fuel System Service",
    description:
      "Fuel-system inspection and cleaning to help find common causes of rough running or poor response.",
    icon: Cog,
    image: scannerImage,
    category: "Fuel system",
  },
  {
    title: "General Auto Repair",
    description:
      "A practical workshop for everyday maintenance and repair needs across a range of vehicles.",
    icon: CarFront,
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=960&q=85",
    category: "Workshop",
  },
  {
    title: "Cooling System Service",
    description:
      "Cooling-system checks to spot leaks, component wear and other potential engine-temperature issues.",
    icon: Disc3,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=960&q=85",
    category: "Maintenance",
  },
];

export const galleryItems = [
  {
    title: "Workshop service bay",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Modern vehicle on the road",
    category: "Vehicles",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Hybrid charging technology",
    category: "Hybrid",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Automotive diagnostics",
    category: "Diagnostics",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Performance and design",
    category: "Vehicles",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Tools of the trade",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Ready for the road",
    category: "Vehicles",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Workshop detail",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=90",
  },
];
