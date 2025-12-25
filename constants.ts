import { Magnet, Filter, Handshake, TrendingUp } from 'lucide-react';
import { FunnelStage, Testimonial, ComparisonPoint, FAQItem } from './types';

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    id: 1,
    title: 'ATTRACT',
    description: 'Strategic positioning and CEO-led brand building across Bergen to Monmouth County.',
    icon: Magnet,
    outputs: ['Brand Identity', 'Video Library', 'Organic Strategy']
  },
  {
    id: 2,
    title: 'CONVERT',
    description: 'Targeted ads and high-converting pages capturing ready-to-buy homeowners.',
    icon: Filter,
    outputs: ['Paid Campaigns', 'Landing Pages', 'Lead Capture']
  },
  {
    id: 3,
    title: 'CLOSE',
    description: 'GoHighLevel automation that turns conversations into contracts while you sleep.',
    icon: Handshake,
    outputs: ['CRM Automation', 'Nurture Sequences', 'Appt. Setting']
  },
  {
    id: 4,
    title: 'SCALE',
    description: 'Data-driven optimization to build predictable revenue from Brooklyn to NJ.',
    icon: TrendingUp,
    outputs: ['Analytics Dashboards', 'Optimization', 'Growth Forecasts']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Mike R.',
    role: 'HVAC Owner',
    location: 'Morris County',
    quote: 'I went from praying for leads to turning customers away. The difference is having a real system.',
    metrics: [
      { label: 'Lead Cost', value: '$185', description: 'Down from $650' },
      { label: 'Revenue', value: '+$340K', description: 'Year over Year' }
    ]
  },
  {
    id: 't2',
    name: 'Sarah J.',
    role: 'Remodeling',
    location: 'Saddle River',
    quote: 'Finally, everything works together. No more arguing between the ad guy and the web guy.',
    metrics: [
      { label: 'Close Rate', value: '58%', description: 'Up from 22%' },
      { label: 'Pipeline', value: '6 Wks', description: 'Booked Out' }
    ]
  }
];

export const COMPARISON_POINTS: ComparisonPoint[] = [
  { feature: 'Scope', typical: 'One channel (ads OR content)', fullFunnel: 'Complete system (4 stages)' },
  { feature: 'Integration', typical: 'You coordinate agencies', fullFunnel: 'Seamlessly integrated' },
  { feature: 'Accountability', typical: 'Finger-pointing', fullFunnel: 'We own the pipeline' },
  { feature: 'Technology', typical: 'You manage the tools', fullFunnel: 'GHL Certified Expert Setup' },
  { feature: 'Contract', typical: '12-month lock-in', fullFunnel: '90-day implementation' }
];

export const FAQS: FAQItem[] = [
  {
    question: "How is this different from hiring a marketing agency?",
    answer: "Most agencies focus on one piece—ads, SEO, or video. We build the entire Full Funnel Growth System™ from Attract to Scale. We don't just generate leads; we build the infrastructure to close them and the brand authority to attract better ones."
  },
  {
    question: "Why only 5 clients per quarter?",
    answer: "Building a complete system requires deep attention. We aren't a volume shop. We act as your growth partner, which means we need the bandwidth to handle strategy, production, and optimization personally."
  },
  {
    question: "Do you service my area?",
    answer: "We specialize in the high-competitive markets of Northern New Jersey (Saddle River to Manalapan) and NYC Metro (Brooklyn & Staten Island). We understand the local market dynamics better than national agencies."
  },
  {
    question: "What is the 90-day implementation?",
    answer: "It takes 90 days to fully build, launch, and optimize all 4 stages of the system. While you'll see activity sooner, 90 days allows the system to gather data and begin compounding results."
  }
];