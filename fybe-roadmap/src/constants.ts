import { Shield, Zap, Globe, Cpu, Layers, Layout, Bell, BarChart3, Wallet, Link } from 'lucide-react';

export const ROADMAP_DATA = [
  {
    id: 'mission',
    title: 'FYBE DEVELOPMENT ROADMAP',
    description: 'AT FYBE, TRANSPARENCY IS KEY TO BUILDING OUR FUTURE. THIS ROADMAP OUTLINES HOW WE ARE EVOLVING FROM A CORE CONCEPT INTO A HIGH-TECH PLATFORM, KEEPING YOU INFORMED ABOUT EVERY ENHANCEMENT AND LONG-TERM GOAL AS WE REDEFINE DIGITAL IMMERSION FOR 2026-2027.',
    icon: Globe,
    isHero: true,
  },
  {
    id: 'live',
    label: '01 // LIVE',
    title: 'CORE PLATFORM',
    subtitle: 'MASTER YOUR DIGITAL ASSETS WITH ENGINEERING PRECISION.',
    features: [
      'Customizable Crypto Alerts',
      'Optimized User Interface',
      'Advanced Notification Functions',
      'Mobile Apps',
      'LIVE Market Price Tracker',
      'Portfolio Tracking',
      'Market Analysis Tools',
      'Curated Live News Feeds',
    ],
    icon: Zap,
  },
  {
    id: 'next',
    label: '02 // COMING UP',
    title: 'DEFI INTEGRATION',
    subtitle: 'SEAMLESSLY CONNECT TO STAKING AND LENDING PROTOCOLS. EARN YIELD DIRECTLY THROUGH THE FYBE INTERFACE.',
    features: [
      'Blockchain Smart Contracting',
      'Staking & Yield Optimization',
      'On Chain Risk Dashboard',
    ],
    additionalFeatures: [
      'AI-Driven Modules',
      'Educational Resources',
      'Real Time Community Hub',
    ],
    icon: Layers,
  },
  {
    id: 'future',
    label: '03 // FUTURE RELEASE',
    title: 'ASSET TOKENIZATION',
    subtitle: 'BRIDGING THE PHYSICAL AND DIGITAL. WE ARE BUILDING THE RAILS TO TOKENIZE REAL WORLD ASSETS: REAL ESTATE, GOLD, AND EQUITY.',
    features: [
      'Tokenized Stock',
      'Streamlined Capital Raising',
      'Equity Tokenization',
      'Decentralized Yield Vaults',
      'Market Access',
      'Broader Asset Tokenization',
      'AI-Assisted Market Insights',
      'Monetization & Partnerships',
    ],
    icon: Cpu,
  },
  {
    id: 'dock',
    title: 'Docking Complete.',
    subtitle: 'READY TO ONBOARD?',
    buttonLabel: 'INITIATE LAUNCH',
    isEnd: true,
    navLinks: ['HOME', 'FYBE', 'PRODUCT', 'DEVELOPMENT', 'MILESTONE', 'ABOUT US']
  },
];

export const TIMELINE_ITEMS = [
  { id: 'mission', label: 'MISSION' },
  { id: 'live', label: 'LIVE' },
  { id: 'next', label: 'NEXT' },
  { id: 'future', label: 'FUTURE' },
  { id: 'dock', label: 'DOCK' },
];
