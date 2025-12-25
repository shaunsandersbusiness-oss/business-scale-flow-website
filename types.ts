import { LucideIcon } from "lucide-react";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  metrics?: {
    label: string;
    value: string;
    description: string;
  }[];
}

export interface FunnelStage {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  outputs: string[];
}

export interface ComparisonPoint {
  feature: string;
  typical: string;
  fullFunnel: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}