
import { Currency, PricingPlan, Partner } from './types';

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Entry",
    description: "Where Stability Meets Scalability.",
    price: {
      [Currency.BRL]: 19.90,
      [Currency.MXN]: 69.00
    },
    features: [
      "1 Minecraft Instance",
      "4GB DDR5 RAM",
      "Ryzen 9 7950X Core (1 vCore)",
      "Unmetered NVMe Storage",
      "Basic DDoS Protection (500Gbps)"
    ]
  },
  {
    name: "Standard",
    description: "Most Popular for Growing Communities.",
    price: {
      [Currency.BRL]: 44.90,
      [Currency.MXN]: 159.00
    },
    features: [
      "2 Minecraft Instances",
      "12GB DDR5 RAM",
      "Ryzen 9 7950X Core (3 vCores)",
      "Unmetered NVMe Storage",
      "Advanced Shield DDoS Mitigation",
      "Daily Backups"
    ],
    isPopular: true
  },
  {
    name: "Enterprise",
    description: "Pure Power for Network Hubs.",
    price: {
      [Currency.BRL]: 99.90,
      [Currency.MXN]: 349.00
    },
    features: [
      "Unlimited Instances",
      "32GB DDR5 RAM",
      "Ryzen 9 7950X Core (8 vCores)",
      "Dedicated NVMe Storage",
      "Path.net + Cosmic Protection",
      "24/7 Priority Support"
    ]
  }
];

export const PARTNERS: Partner[] = [
  { name: "GitHub", logo: "https://www.vectorlogo.zone/logos/github/github-icon.svg" },
  { name: "Cloudflare", logo: "https://www.vectorlogo.zone/logos/cloudflare/cloudflare-icon.svg" },
  { name: "Docker", logo: "https://www.vectorlogo.zone/logos/docker/docker-icon.svg" },
  { name: "React", logo: "https://www.vectorlogo.zone/logos/reactjs/reactjs-icon.svg" },
  { name: "Next.js", logo: "https://www.vectorlogo.zone/logos/nextjs/nextjs-icon.svg" }
];

export const REVIEWS = [
  {
    name: "Gabriel Santos",
    role: "Founder, CraftBR Network",
    content: "Switching to MineGuard was the best decision. Latency dropped by 40% for our BR players.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Mariana Lima",
    role: "Server Administrator",
    content: "The DDoS protection actually works. We survived a 200Gbps attack without a single lag spike.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Diego Rodriguez",
    role: "Lead Developer, MX-Craft",
    content: "SFTP access is lightning fast and the Ryzen 9 7950X is a beast for our custom Java plugins.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Isabella Gomez",
    role: "Modpack Creator",
    content: "Finally a host that handles 300+ mods smoothly. The DDR5 RAM makes a massive difference.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Lucas Ferreira",
    role: "YouTuber (1.2M Subs)",
    content: "Recording my series here is a dream. No TPS drops even with 100 players online simultaneously.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  }
];
