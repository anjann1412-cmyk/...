import heroAgencyImg from '../assets/images/hero_ecommerce_agency_1796389459046.jpg';
import avatarRajeshwariImg from '../assets/images/seller_avatar_rajeshwari_1796389458968.jpg';
import avatarHarpreetImg from '../assets/images/seller_avatar_harpreet_1796389460348.jpg';
import avatarSiddharthImg from '../assets/images/seller_avatar_siddharth_1796389463251.jpg';

export const CONTACT_INFO = {
  brandName: 'Bansal E-Commerce',
  tagline: 'Grow Your Business With Strategy',
  phoneDisplay: '+91 90349 56716',
  phoneRaw: '919034956716',
  whatsappNumber: '9034956716',
  email: 'bansalecommerceaayan@gmail.com',
  instagramHandle: '@bansalecommerces',
  instagramUrl: 'https://instagram.com/bansalecommerces',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Growth System', href: '#system' },
  { label: 'Results', href: '#results' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const HERO_STATS = [
  {
    value: '1,000+',
    label: 'Sellers Trust Us',
    detail: 'Active seller accounts managed across India',
  },
  {
    value: '100+',
    label: 'Expert Team Managers',
    detail: 'Dedicated SEO, catalog & pricing specialists',
  },
  {
    value: '4X–5X',
    label: 'Sales Growth',
    detail: 'Average revenue lift achieved in 90–180 days',
  },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
  iconKey: 'search' | 'layout' | 'tag' | 'trending' | 'shield';
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    number: '01.',
    title: 'SEO & Keyword Optimization',
    description:
      'We research high-intent buyer search terms and weave them naturally into your product titles, search tags, and backend fields so your catalog ranks on page one.',
    deliverable: 'Category keyword matrix + backend search term indexing',
    iconKey: 'search',
    featured: true,
  },
  {
    id: 'listings',
    number: '02.',
    title: 'High-Converting Listings',
    description:
      'Clean product titles, benefit-led bullet points, A+ visual hierarchy, and accurate size or spec tables engineered to turn marketplace browsers into repeat buyers.',
    deliverable: 'Full catalog copy rewrite + visual brief & attribute audit',
    iconKey: 'layout',
    featured: true,
  },
  {
    id: 'pricing',
    number: '03.',
    title: 'Competitive Price Strategy',
    description:
      'Protect your Buy Box share without destroying profit margins. We track competitor pricing, marketplace commission slabs, and deal-event windows daily.',
    deliverable: 'Margin calculator + Buy Box & festive pricing playbook',
    iconKey: 'tag',
  },
  {
    id: 'organic',
    number: '04.',
    title: 'Organic Order Growth',
    description:
      'Sustainable daily order volume built on strong click-through rates, conversion velocity, and listing relevance—reducing your dependence on high-ACoS ad spend.',
    deliverable: 'Weekly organic rank tracking + conversion rate tuning',
    iconKey: 'trending',
  },
  {
    id: 'health',
    number: '05.',
    title: 'Account Health & Support',
    description:
      'Proactive monitoring of order defect rates, late dispatches, suppressed SKUs, and marketplace policy tickets so your seller account stays safe and active.',
    deliverable: 'Daily health dashboard check + claim & ticket resolution',
    iconKey: 'shield',
  },
];

export interface GrowthStep {
  step: string;
  title: string;
  timeline: string;
  summary: string;
}

export const GROWTH_SYSTEM_STEPS: GrowthStep[] = [
  {
    step: '01',
    title: 'Market Research',
    timeline: 'Week 1',
    summary:
      'Audit category demand, top competitor catalogs, pricing gaps, and missed high-converting search terms.',
  },
  {
    step: '02',
    title: 'SEO Listings',
    timeline: 'Weeks 2–3',
    summary:
      'Rebuild titles, bullet points, backend keywords, and listing visuals to boost search indexing and click-through rate.',
  },
  {
    step: '03',
    title: 'Price Optimization',
    timeline: 'Week 4',
    summary:
      'Calibrate SKU pricing against commission tiers, shipping weight slabs, and competitor Buy Box thresholds.',
  },
  {
    step: '04',
    title: 'Organic Order Growth',
    timeline: 'Months 2–3',
    summary:
      'Compound organic ranking velocity through conversion tuning, review health, and targeted deal participation.',
  },
  {
    step: '05',
    title: 'Account Management',
    timeline: 'Ongoing',
    summary:
      'Daily health protection, inventory alerts, claim recovery, and weekly revenue reviews with your dedicated manager.',
  },
];

export interface ResultCase {
  id: string;
  category: string;
  marketplace: string;
  timeframe: string;
  before: {
    salesLakhs: number;
    orders: number;
    profitINR: number;
    conversionRate: string;
    buyBoxShare: string;
  };
  after: {
    salesLakhs: number;
    orders: number;
    profitINR: number;
    conversionRate: string;
    buyBoxShare: string;
  };
  growthMultiplier: string;
}

export const RESULT_CASES: ResultCase[] = [
  {
    id: 'home-kitchen',
    category: 'Home & Kitchen Brand',
    marketplace: 'Amazon & Flipkart',
    timeframe: '120-Day Turnaround',
    before: {
      salesLakhs: 1.8,
      orders: 240,
      profitINR: 24000,
      conversionRate: '4.2%',
      buyBoxShare: '48%',
    },
    after: {
      salesLakhs: 8.6,
      orders: 1180,
      profitINR: 172000,
      conversionRate: '11.8%',
      buyBoxShare: '92%',
    },
    growthMultiplier: '4.7X Revenue',
  },
  {
    id: 'apparel-ethnic',
    category: 'Apparel & Knitwear Seller',
    marketplace: 'Myntra & Meesho',
    timeframe: '150-Day Turnaround',
    before: {
      salesLakhs: 3.2,
      orders: 410,
      profitINR: 38000,
      conversionRate: '3.6%',
      buyBoxShare: '54%',
    },
    after: {
      salesLakhs: 14.5,
      orders: 1920,
      profitINR: 265000,
      conversionRate: '9.4%',
      buyBoxShare: '95%',
    },
    growthMultiplier: '4.5X Revenue',
  },
  {
    id: 'electronics-acc',
    category: 'Mobile & Tech Accessories',
    marketplace: 'Amazon.in',
    timeframe: '90-Day Turnaround',
    before: {
      salesLakhs: 2.1,
      orders: 315,
      profitINR: 29000,
      conversionRate: '5.1%',
      buyBoxShare: '52%',
    },
    after: {
      salesLakhs: 9.8,
      orders: 1490,
      profitINR: 198000,
      conversionRate: '13.2%',
      buyBoxShare: '94%',
    },
    growthMultiplier: '4.6X Revenue',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  subtitle: string;
  highlightNote?: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹7,999',
    period: '/ month',
    subtitle: 'For new or single-channel sellers building a solid SEO foundation.',
    ctaLabel: 'Start With Starter',
    features: [
      '1 Marketplace (Amazon, Flipkart, or Meesho)',
      'Up to 50 SKU SEO & keyword optimizations',
      'Catalog error & suppressed listing cleanup',
      'Baseline pricing & margin sheet setup',
      'Bi-weekly account health & order report',
      'Direct WhatsApp support (Mon–Sat)',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '₹14,999',
    period: '/ month',
    subtitle: 'For growing brands ready for 4X–5X organic order momentum.',
    highlightNote: 'Most Popular for Scaling Sellers',
    highlighted: true,
    ctaLabel: 'Choose Growth Plan',
    features: [
      'Up to 2 Marketplaces managed end-to-end',
      'Up to 200 SKU SEO, bullets & A+ content copy',
      'Daily Buy Box & competitor price tracking',
      'Organic ranking sprints & deal event planning',
      'Dedicated Account Manager + weekly KPI call',
      'Full account health, SLA & claim recovery',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹24,999',
    period: '/ month',
    subtitle: 'For multi-portal sellers scaling large catalogs with senior strategy.',
    ctaLabel: 'Book Premium Strategy',
    features: [
      '3+ Marketplaces (Amazon, Flipkart, Meesho, Myntra)',
      'Unlimited SKU catalog & variation architecture',
      'Brand Store design & A+ visual direction',
      'Dynamic margin & festive sale pricing strategy',
      'Senior Growth Strategist + priority WhatsApp desk',
      'Return-rate reduction & negative-review mitigation',
    ],
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  marketplace: string;
  outcome: string;
  quote: string;
  avatar: string;
  initials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rajeshwari',
    name: 'Rajeshwari Verma',
    role: 'Founder',
    company: 'Aarav Homeware',
    city: 'Jaipur',
    marketplace: 'Amazon & Flipkart',
    outcome: '8 to 46 daily orders in 4 months',
    quote:
      'Before Bansal E-Commerce, our stainless cookware listings sat on page four with barely 8 orders a day. Within four months of rewriting our SEO titles and fixing our pricing tiers, we now average 46 daily orders at a healthier net margin.',
    avatar: avatarRajeshwariImg,
    initials: 'RV',
  },
  {
    id: 'harpreet',
    name: 'Harpreet Singh Gill',
    role: 'Director',
    company: 'Gill Knitwear Co.',
    city: 'Ludhiana',
    marketplace: 'Myntra & Meesho',
    outcome: '₹3.2L to ₹14.5L monthly sales',
    quote:
      'Returns and suppressed listings were quietly draining our profits every quarter. Their account manager cleaned up our size charts, fixed 60+ catalog errors in two weeks, and scaled our monthly revenue from ₹3.2L to ₹14.5L.',
    avatar: avatarHarpreetImg,
    initials: 'HG',
  },
  {
    id: 'siddharth',
    name: 'Siddharth Kulkarni',
    role: 'Co-Founder',
    company: 'VoltEdge Accessories',
    city: 'Pune',
    marketplace: 'Amazon.in',
    outcome: '34% lower ad spend, 3X organic orders',
    quote:
      'We used to burn money on sponsored ads because our organic rank never held. Bansal rebuilt our keyword architecture and Buy Box pricing model—our ad spend dropped by 34% while organic daily orders tripled.',
    avatar: avatarSiddharthImg,
    initials: 'SK',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which online marketplaces does Bansal E-Commerce manage?',
    answer:
      'We manage seller accounts across Amazon.in, Flipkart, Meesho, Myntra, Ajio, and JioMart. Whether you sell on a single portal or run a multi-channel catalog, our team assigns specialists familiar with each platform’s ranking and commission rules.',
  },
  {
    question: 'How soon will I start seeing growth in organic orders and sales?',
    answer:
      'In the first 14 to 21 days, we fix listing suppression, index missing buyer keywords, and plug pricing leaks—often producing immediate visibility gains. Sustained 4X–5X sales velocity typically compounds between days 60 and 120 as organic rankings stabilize.',
  },
  {
    question: 'Do I have to share my primary login password or bank details?',
    answer:
      'Never. We work strictly through official marketplace User Permissions (secondary sub-user access). You retain 100% ownership of your seller account, payouts, and banking settings at all times.',
  },
  {
    question: 'What happens during the Free Account Review?',
    answer:
      'A senior account manager audits your live listings, keyword indexing, pricing competitiveness, and account health metrics. Within 24 business hours, you receive a clear diagnostic summary and a 30-day growth checklist—with zero obligation to sign up.',
  },
  {
    question: 'Are there long-term lock-in contracts or hidden commissions?',
    answer:
      'No. All plans operate on transparent month-to-month retainers with clear monthly deliverables. Sellers stay with Bansal E-Commerce because of measurable order growth and net profit improvement, not restrictive lock-in clauses.',
  },
  {
    question: 'Can you help recover suppressed listings or poor account health?',
    answer:
      'Yes. Our Account Health & Support team handles suppressed SKU fixes, category approval tickets, Plan of Action (POA) appeals, shipping claim recoveries, and Order Defect Rate (ODR) protection before issues threaten account suspension.',
  },
];

export const MARKETPLACE_OPTIONS = [
  'Amazon.in',
  'Flipkart',
  'Meesho',
  'Myntra',
  'Multiple Marketplaces',
] as const;

export const HERO_IMAGE_PATH = heroAgencyImg;
