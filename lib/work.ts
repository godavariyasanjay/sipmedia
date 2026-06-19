import {
  Eye,
  MapPin,
  QrCode,
  Users,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type Project = {
  title: string;
  category: string;
  tag: string;
  image: string;
  bg: string;
  description: string;
  stat1: string;
  stat1Label: string;
  stat1Icon: LucideIcon;
  stat2: string;
  stat2Label: string;
  stat2Icon: LucideIcon;
};

export const projects: Project[] = [
  {
    title: "Melbourne Roasters",
    category: "Local Retail",
    tag: "Branding",
    image: "/work/cafe1.png",
    bg: "",
    description: "Branded cups distributed across premium Melbourne cafés.",
    stat1: "25,000+",
    stat1Label: "Impressions",
    stat1Icon: Eye,
    stat2: "12",
    stat2Label: "Partner Cafés",
    stat2Icon: MapPin,
  },

  {
    title: "FitLab Studio",
    category: "QR Campaign",
    tag: "Lead Generation",
    image: "/work/cafe2.png",
    bg: "",
    description:"QR-powered campaign driving new member signups.",
    stat1: "380+",
    stat1Label: "QR Scans",
    stat1Icon: QrCode,
    stat2: "67",
    stat2Label: "Signups",
    stat2Icon: Users,
  },

  {
    title: "Community Food Drive",
    category: "Non-Profit",
    tag: "Awareness",
    image: "/work/cafe3.png",
    bg: "",
    description:"Community awareness campaign supporting local causes.",
    stat1: "8",
    stat1Label: "Partner Cafés",
    stat1Icon: MapPin,

    stat2: "1,200+",
    stat2Label: "Visits",
    stat2Icon: TrendingUp,
  },
  {
    title: "Summer Campaign",
    category: "Local Retail",
    tag: "Branding",
    image: "/work/cafe4.png",
    bg: "",
    description:"Branded cups distributed across premium Melbourne cafés.",
    stat1: "25,000+",
    stat1Label: "Impressions",
    stat1Icon: Eye,
    stat2: "12",
    stat2Label: "Partner Cafés",
    stat2Icon: MapPin,
  },
];