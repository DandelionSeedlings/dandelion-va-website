'use client';

import { useEffect, useState } from 'react';
import { useReferral } from '../lib/referral';
import { motion } from 'framer-motion';
import { 
  FaCheckCircle, FaEye, FaShoppingCart, FaTimes, 
  FaUsers, FaFileInvoice, FaBoxes, FaChartLine, 
  FaCalendarAlt, FaBullhorn, FaTshirt, FaClock,
  FaBuilding, FaCogs, FaReceipt, FaArrowRight,
  FaBalanceScale, FaMoneyBillWave, FaCalculator,
  FaTag, FaPercentage, FaBookOpen, FaWallet, FaSchool, FaBaby
} from 'react-icons/fa';

const ORDER_FORM_URL = '/order';

// Floating seeds configuration
const floatingSeeds = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${5 + (i * 11) % 90}%`,
  top: `${10 + (i * 13) % 80}%`,
  size: 20 + (i % 4) * 15,
  delay: i * 1.2,
  duration: 16 + (i % 5) * 4,
  opacity: 0.08 + (i % 3) * 0.04
}));

// Screenshot panels shown at the top of each product card. Products without a screenshot yet get a quiet icon panel.
const productVisuals = {
  connectability: { img: '/images/connectability/dashboard.webp', tint: '#E1F0E7' },
  bookability: { img: '/images/bookability/bookings.webp', tint: '#FBE4EA' },
  receiptsnap: { img: '/images/receiptsnap/receipts.webp', tint: '#F8E6D2' },
  visibility: { img: '/images/visibility/calendar.webp', tint: '#EAE4F7' },
  payability: { img: '/images/payability/invoices.webp', tint: '#F3EBD6' },
  budgetability: { img: '/images/budgetability/dashboard.webp', tint: '#E4EEF8' },
  aceiq: { img: '/images/aceiq/dashboard.webp', tint: '#ECE7F8' },
  'aceiq-junior': { img: '/images/aceiq-junior/spelling-colours.webp', tint: '#FBF1DC' },
  scalability: { img: '/images/scalability/dashboard.webp', tint: '#E8E4D8' },
  availability: { img: '/images/availability/dashboard.webp', tint: '#E1ECEF' },
  'mini-cash-up': { img: '/images/mini-cash-up/dashboard.webp', tint: '#E0F2EE' },
  'trackability': { img: '/images/trackability/dashboard.webp', tint: '#E8EEF8' },
  expectability: { img: '/images/expectability/card.webp', tint: '#F1FBEE' },
  'schoolability': { img: '/images/schoolability/dashboard.webp', tint: '#F6EED8' },
  orderability: { img: '/images/orderability/card.webp', tint: '#E6EFE9' },
  profitability: { img: '/images/profitability/dashboard.webp', tint: '#E3F1E6' },
  'cv-portfolio': { img: '/images/cv/builder.webp', tint: '#E7E6F6' },
  adaptability: { img: '/images/adaptability/card.webp', tint: '#F3EBD6' },
  marketability: { img: '/images/marketability/card.webp', tint: '#EAE4F7' },
  promotability: { img: '/images/promotability/card.webp', tint: '#FBE4EA' },
};

const productCategories = [
  {
    id: 'client-management',
    title: 'Clients and bookings',
    icon: FaUsers,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['connectability', 'scalability', 'bookability']
  },
  {
    id: 'financial-operations',
    title: 'Money',
    icon: FaMoneyBillWave,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['orderability', 'payability', 'budgetability', 'profitability', 'mini-cash-up']
  },
  {
    id: 'learning',
    title: 'Schools and learning',
    icon: FaBookOpen,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['schoolability', 'aceiq', 'aceiq-junior']
  },
  {
    id: 'family',
    title: 'Home and family',
    icon: FaBaby,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['expectability']
  },
  {
    id: 'inventory',
    title: 'Stock and suppliers',
    icon: FaBoxes,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['availability']
  },
  {
    id: 'people-time',
    title: 'Staff',
    icon: FaClock,
    color: 'text-white',
    bgColor: 'bg-navy-800',
    borderColor: 'border-gray-500/30',
    products: ['trackability']
  },
  {
    id: 'quick-solutions',
    title: 'Quick tools',
    icon: FaEye,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['receiptsnap', 'visibility']
  },
  {
    id: 'growth-branding',
    title: 'Marketing and growth',
    icon: FaBullhorn,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['marketability', 'promotability', 'cv-portfolio']
  },
  {
    id: 'custom',
    title: 'Made for you',
    icon: FaCogs,
    color: 'text-gold',
    bgColor: 'bg-navy-900',
    borderColor: 'border-gold/30',
    products: ['adaptability']
  }
];

const products = [
  {
    id: 'connectability',
    name: 'ConnectAbility',
    subtitle: 'CRM Mini',
    price: 0,
    priceLabel: 'FREE',
    description: 'A free CRM to keep track of leads, log every conversation and never miss a follow-up. Move up to Scalability when you need a team pipeline.',
    tagline: 'Never lose track of a lead again.',
    icon: FaUsers,
    color: 'from-emerald-500 to-teal-600',
    badge: 'FREE',
    badgeColor: 'bg-emerald-500',
    available: true,
    orderUrl: '/connectability',
    features: ['Contact management', 'Lead tracking', 'Basic pipeline', 'Email integration'],
    category: 'client-management'
  },
  {
    id: 'scalability',
    name: 'Scalability',
    subtitle: 'CRM Pro',
    price: 499,
    priceLabel: 'R499',
    description: 'Deals, a pipeline board, tasks and follow-ups for small teams that have outgrown a contact list. Everyone shares one private link, and it all stays in your own Google Sheet.',
    tagline: 'Every deal, every follow-up, one place.',
    icon: FaUsers,
    color: 'from-blue-500 to-indigo-600',
    badge: 'NEW',
    badgeColor: 'bg-blue-500',
    available: true,
    orderUrl: '/scalability',
    features: ['Deals and a pipeline board', 'Stages and win chances you set', 'Tasks and follow-ups', 'Win rate and quiet deals'],
    category: 'client-management'
  },
  {
    id: 'bookability',
    name: 'BookAbility',
    subtitle: 'Appointment Scheduler',
    price: 499,
    priceLabel: 'R499',
    description: 'Clients book themselves from a link or QR code. Email and WhatsApp confirmations, Google Calendar sync and a loyalty card, in your own Google Sheet.',
    tagline: 'Let clients book themselves while you focus on delivering.',
    icon: FaBookOpen,
    color: 'from-rose-400 to-pink-500',
    badge: null,
    badgeColor: '',
    available: true,
    orderUrl: '/bookability',
    features: ['Link and QR code self-booking', 'Email and WhatsApp confirmations', 'Google Calendar sync', 'Loyalty card with stamps'],
    category: 'client-management'
  },
  {
    id: 'receiptsnap',
    name: 'ReceiptSnap',
    subtitle: 'Receipt Tracker',
    price: 299,
    priceLabel: 'R299',
    description: 'Snap photos of receipts, automatically extract data with AI, and export clean CSV files for your bookkeepers.',
    tagline: 'Snap. Save. Done.',
    icon: FaReceipt,
    color: 'from-amber-500 to-orange-600',
    badge: 'NEW',
    badgeColor: 'bg-amber-500',
    available: true,
    orderUrl: '/receiptsnap',
    features: ['AI OCR extraction', 'Auto-categorization', 'CSV export', 'Cloud storage'],
    category: 'quick-solutions'
  },
  {
    id: 'visibility',
    name: 'Visibility',
    subtitle: 'Content Planner',
    price: 299,
    priceLabel: 'R299',
    description: 'Plan your AI written posts in one calendar, check they are ready, and let clients approve them from a link.',
    tagline: 'Your AI creates. Visibility organises.',
    icon: FaCalendarAlt,
    color: 'from-violet-500 to-purple-600',
    badge: 'NEW',
    badgeColor: 'bg-violet-500',
    available: true,
    orderUrl: '/visibility',
    features: ['Content calendar', 'Client approval links', 'Ready checklist', 'Results tracking'],
    category: 'quick-solutions'
  },
  {
    id: 'payability',
    name: 'PayAbility',
    subtitle: 'Invoice Sorter Pro',
    price: 499,
    priceLabel: 'R499',
    description: 'A complete invoicing system that runs from your own Google Sheet: invoices, quotes, payment links and VAT reports, opened from one private link.',
    tagline: 'Know who owes you, and get paid.',
    icon: FaFileInvoice,
    color: 'from-cyan-500 to-blue-600',
    badge: null,
    badgeColor: '',
    available: true,
    orderUrl: '/payability',
    features: ['PDF invoices and email', 'Quotes and credit notes', 'Payment links', 'VAT reports'],
    category: 'financial-operations'
  },
  {
    id: 'budgetability',
    name: 'BudgetAbility',
    subtitle: 'Household Finance Tracker',
    price: 499,
    priceLabel: 'R499',
    description: 'Accounts, budgets, bills, goals and debt payoff for your household, in more than one currency, kept in your own Google Sheet and opened from one private link.',
    tagline: 'Know where the money went, in any currency.',
    icon: FaWallet,
    color: 'from-emerald-500 to-teal-600',
    badge: 'NEW',
    badgeColor: 'bg-emerald-500',
    available: true,
    orderUrl: '/budgetability',
    features: ['Multi currency accounts', 'Budgets and bills', 'Debt payoff plan', 'CSV export'],
    category: 'financial-operations'
  },
  {
    id: 'aceiq',
    name: 'AceIQ',
    subtitle: 'AI Study Helper',
    price: 199,
    priceLabel: 'R199',
    description: 'Turns school notes into colour coded summaries, flashcards, mind maps and practice tests, plans the exam timetable and shows progress, in English or Afrikaans, kept in your own Google Sheet. Year end special, R499 from 2027.',
    tagline: 'Study smarter from your own notes.',
    icon: FaBookOpen,
    color: 'from-indigo-500 to-purple-600',
    badge: 'NEW',
    badgeColor: 'bg-indigo-500',
    available: true,
    orderUrl: '/aceiq',
    features: ['Summaries, flashcards, mind maps', 'Practice tests', 'Exam timetable and progress report', 'English and Afrikaans'],
    category: 'learning'
  },
  {
    id: 'aceiq-junior',
    name: 'AceIQ Junior',
    subtitle: 'Grade R to 3',
    price: 499,
    priceLabel: 'R499',
    description: 'Colour coded spelling words, printable practice sheets, maths sheets with answer pages and flashcards for Grade R to 3, in English or Afrikaans. No AI, and it stays in your own Google Sheet.',
    tagline: 'Spelling, maths and flashcards for little learners.',
    icon: FaBookOpen,
    color: 'from-amber-500 to-orange-600',
    badge: 'NEW',
    badgeColor: 'bg-amber-500',
    available: true,
    orderUrl: '/aceiq-junior',
    features: ['Colour coded spelling', 'Practice and maths sheets', 'Flashcards with stars', 'English and Afrikaans'],
    category: 'learning'
  },
  {
    id: 'availability',
    name: 'Availability',
    subtitle: 'Stock & Supplier Pro',
    price: 499,
    priceLabel: 'R499',
    description: 'Stock levels, a reorder list and purchase orders for your suppliers. Everyone shares one private link, and it all stays in your own Google Sheet.',
    tagline: 'Reorder before you run out.',
    icon: FaBoxes,
    color: 'from-sky-500 to-cyan-600',
    badge: 'NEW',
    badgeColor: 'bg-sky-500',
    available: true,
    orderUrl: '/availability',
    features: ['Stock levels and reorder alerts', 'Purchase orders by print or email', 'Part deliveries and stock takes', 'Supplier details and ratings'],
    category: 'inventory'
  },
  {
    id: 'profitability',
    name: 'Profitability',
    subtitle: 'Income & Expenses',
    price: 799,
    priceLabel: 'R799',
    description: 'Bring in your bank statements, sort every transaction into a category and see what you made and what you spent, without typing it all in by hand.',
    tagline: 'See your profit without the spreadsheet stress.',
    icon: FaChartLine,
    color: 'from-rose-500 to-pink-600',
    badge: null,
    badgeColor: '',
    available: true,
    orderUrl: '/profitability',
    features: ['Banking ledger', 'CSV import', 'Profit/loss reports', 'Category tracking'],
    category: 'financial-operations'
  },
  {
    id: 'orderability',
    name: 'OrderAbility',
    subtitle: 'Orders, Invoices & Money',
    price: 799,
    priceLabel: 'R799',
    description: 'Take orders from WhatsApp, send invoices and see who still owes you. Stock, suppliers and your profit, in your own Google Sheet.',
    tagline: 'Know who has paid and what is left.',
    icon: FaShoppingCart,
    color: 'from-emerald-500 to-teal-600',
    badge: 'NEW',
    badgeColor: 'bg-emerald-600',
    available: true,
    orderUrl: '/orderability',
    features: ['Orders and invoices', 'Who still owes you', 'Stock and supplier orders', 'Profit on what you sold'],
    category: 'financial-operations'
  },
  {
    id: 'marketability',
    name: 'Marketability',
    subtitle: 'SMM & Web Framework',
    price: 0,
    priceLabel: 'Request Quote',
    description: 'Tiered digital strategies, social media management intake, and fast GitHub/Vercel website launch workflows.',
    tagline: 'Get seen, then get enquiries.',
    icon: FaBullhorn,
    color: 'from-violet-500 to-purple-600',
    badge: 'REQUEST QUOTE',
    badgeColor: 'bg-violet-500',
    available: true,
    orderUrl: 'https://script.google.com/macros/s/AKfycbwxnnUTTw6rkzb1579hAGHSEy90AJQDHUpYSdIsccgUzxsq00tFpQqoNwewDHQzn2ty/exec',
    features: ['Strategy intake', 'Social media management', 'Website launch', 'Conversion tracking'],
    category: 'growth-branding'
  },
  {
    id: 'promotability',
    name: 'Promotability',
    subtitle: 'Corporate Swag Tracker',
    price: 0,
    priceLabel: 'Request Quote',
    description: 'Visual proofing, local South African supplier directory linking, and markup calculators for physical branded merchandise.',
    tagline: 'Branded gifts and merch, without the back and forth.',
    icon: FaTshirt,
    color: 'from-pink-500 to-rose-600',
    badge: 'REQUEST QUOTE',
    badgeColor: 'bg-pink-500',
    available: true,
    orderUrl: 'https://script.google.com/macros/s/AKfycbwvyLaypTc0yWj5xcAIw0PmtngDvE2B4REgkzJr1u6nFcJIJ8Zz8o68RxNWRaI9gVyt/exec',
    features: ['Visual proofing', 'Supplier directory', 'Markup calculator', 'Order tracking'],
    category: 'growth-branding'
  },
  {
    id: 'expectability',
    name: 'Expectability',
    subtitle: 'Pregnancy Tracker',
    price: 299,
    priceLabel: 'R299',
    description: 'A gentle pregnancy tracker you open from a private link on your phone. Exact weeks and days, baby size, weekly notes, appointments with calendar reminders and a place for scans, in soft pastel colours.',
    tagline: 'Your pregnancy, one gentle page at a time.',
    icon: FaBaby,
    color: 'from-green-300 to-emerald-400',
    badge: 'NEW',
    badgeColor: 'bg-green-500',
    available: true,
    orderUrl: '/expectability',
    features: ['Exact weeks and days', 'Baby size and weekly notes', 'Appointments with calendar reminders', 'Pink, blue or neutral theme'],
    category: 'family'
  },
  {
    id: 'trackability',
    name: 'TrackAbility',
    subtitle: 'Staff Time, Leave & Payslips',
    price: 799,
    priceLabel: 'R799',
    description: 'Staff clock in on a shop tablet or with a QR code and their own PIN. Overtime, leave balances and printable payslips with UIF, in your own Google Sheet.',
    tagline: 'Pay the hours that were worked.',
    icon: FaClock,
    color: 'from-indigo-400 to-blue-500',
    badge: 'NEW',
    badgeColor: 'bg-indigo-500',
    available: true,
    orderUrl: '/trackability',
    features: ['Tablet and QR clock-in with PINs', 'Overtime and public holidays', 'Leave balances', 'Payslips with UIF'],
    category: 'people-time'
  },
  {
    id: 'schoolability',
    name: 'SchoolAbility',
    subtitle: 'Aftercare Records',
    price: 1499,
    priceLabel: 'R1,499',
    description: 'Parents register with a link, teachers sign children in and out at the gate on a phone, and every parent gets a private page with notes, the register and their statement. Afrikaans and English, in your own Google Sheet.',
    tagline: 'Know who fetched every child.',
    icon: FaSchool,
    color: 'from-amber-400 to-yellow-500',
    badge: 'NEW',
    badgeColor: 'bg-amber-500',
    available: true,
    orderUrl: '/schoolability',
    features: ['Parent registration link with POPIA consent', 'Gate register with pickup list', 'Allergies, homework and AceIQ notes', 'Monthly and late pickup fees'],
    category: 'learning'
  },
  {
    id: 'mini-cash-up',
    name: 'Mini Cash-Up',
    subtitle: 'Daily Cash Reconciliation',
    price: 499,
    priceLabel: 'R499',
    description: 'Close each till at the end of the day: float, takings, payouts and the counted cash, with a warning when a drawer is out. For shops, cafés and salons.',
    tagline: 'Balanced books before you lock the door.',
    icon: FaCalculator,
    color: 'from-teal-400 to-cyan-500',
    badge: 'NEW',
    badgeColor: 'bg-teal-500',
    available: true,
    orderUrl: '/mini-cash-up',
    features: ['Daily till reconciliation', 'Float tracking', 'Discrepancy alerts', 'End-of-day reports'],
    category: 'financial-operations'
  },
  {
    id: 'cv-portfolio',
    name: 'CV Builder',
    subtitle: 'South African CVs, built online',
    price: 149,
    priceLabel: 'R149',
    description: 'Build your CV step by step and watch it take shape as you type. One clean column that screening software can read, and a PDF ready to send.',
    tagline: 'A CV that gets read.',
    icon: FaFileInvoice,
    color: 'from-indigo-400 to-violet-500',
    badge: 'NEW',
    badgeColor: 'bg-indigo-500',
    available: true,
    orderUrl: '/cv',
    features: ['Live preview as you type', 'Three easy-to-read looks', 'South African details built in', 'PDF download, R149 once'],
    category: 'growth-branding'
  },
  {
    id: 'adaptability',
    name: 'Adaptability',
    subtitle: 'Done-With-You Setup',
    price: 999,
    priceLabel: 'R999',
    orderUrl: '/adaptability',
    description: 'We put your logo, colours and business name on one of our apps, bring your records across and walk you through it on a call.',
    tagline: 'Your app, with your name on it.',
    icon: FaCogs,
    color: 'from-gold to-amber-600',
    badge: 'RECOMMENDED',
    badgeColor: 'bg-gold',
    available: true,
    features: ['Your logo and colours', 'Your records brought across', '30-min video walkthrough', 'R999 once, per app'],
    category: 'custom'
  },
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [partnerCode, setPartnerCode] = useState('');
  const [globalPartnerCode, setGlobalPartnerCode] = useState('');
  const referral = useReferral(globalPartnerCode);
  const codeActive = referral.valid;

  const openModal = (product) => {
    if (product.available) {
      setSelectedProduct(product);
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setPartnerCode('');
    document.body.style.overflow = 'auto';
  };

  const buildOrderUrl = (product, code) => {
    const base = product.orderUrl || ORDER_FORM_URL;
    const params = new URLSearchParams();

    if (!product.orderUrl) {
      params.set('product', product.name + ' / ' + product.subtitle);
    }
    if (code && code.trim()) {
      params.set('partner', code.trim().toUpperCase());
    }

    const query = params.toString();
    return query ? `${base}?${query}` : base;
  };

  // AceIQ's year end special ends on 31 December 2026. Checked in the browser,
  // so the card shows R499 from 1 January even if the site was built before then.
  const [aceSpecial, setAceSpecial] = useState(true);
  useEffect(() => { setAceSpecial(new Date() < new Date('2027-01-01T00:00:00+02:00')); }, []);
  const getProductById = (id) => {
    const p = products.find(x => x.id === id);
    if (p && p.id === 'aceiq' && !aceSpecial) {
      return { ...p, price: 499, priceLabel: 'R499', description: p.description.replace(' Year end special, R499 from 2027.', '') };
    }
    return p;
  };

  const discountedPrice = (price) => {
    if (price === 0) return price;
    return Math.round(price * 0.9);
  };

  const formatPrice = (price) => {
    return 'R' + price.toLocaleString('en-ZA');
  };

  const getButtonText = (product) => {
    if (!product.available) return 'Coming Soon';
    if (product.price === 0 && !product.orderUrl) return 'Get Free';
    if (product.orderUrl && product.orderUrl.startsWith('/')) return 'Learn More';
    return product.priceLabel === 'Request Quote' ? 'Ask for a quote' : 'Order now';
  };

  const getButtonTarget = (product) => {
    if (!product.available) return '_self';
    if (product.orderUrl && product.orderUrl.startsWith('/')) return '_self';
    return '_blank';
  };

  return (
    <section id="products" className="section-padding bg-cream relative overflow-hidden">
      {/* Floating Dandelion Seeds Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingSeeds.map((seed) => (
          <div
            key={seed.id}
            className="absolute"
            style={{
              left: seed.left,
              top: seed.top,
              width: `${seed.size}px`,
              height: `${seed.size}px`,
              opacity: seed.opacity,
              animation: `float-seed-products ${seed.duration}s ease-in-out ${seed.delay}s infinite`,
            }}
          >
            <img
              src="/images/dandelion-seed.webp"
              alt=""
              className="w-full h-full"
              style={{
                transform: `rotate(${(seed.id * 47) % 360}deg)`,
                filter: 'drop-shadow(0 1px 2px rgba(201,162,39,0.15))'
              }}
              draggable={false}
            />
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes float-seed-products {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(12px, -18px) rotate(4deg);
          }
          50% {
            transform: translate(-8px, -28px) rotate(-2deg);
          }
          75% {
            transform: translate(15px, -12px) rotate(6deg);
          }
        }
      `}</style>

      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-4">How it works</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-navy-900 mb-4">
            Pick what you need. Add more later.
          </h2>
          <p className="text-navy-600 text-lg max-w-2xl mx-auto">
            Each app does one job well and works on its own. They also work side by side, so you can start small.
          </p>
          <p className="text-navy-500 text-base max-w-3xl mx-auto mt-4">
            Every app runs in your own Google account, so your information stays with you. Most come with a free 72 hour demo, so you can try before you buy.
          </p>
          <p className="text-gold-dark font-bold text-sm mt-4">
            No subscriptions. Pay once and it is yours to keep.
          </p>
        </motion.div>

        {/* Referral Code Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-gold/20 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaPercentage className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-navy-900 font-bold text-lg">Have a Referral Code?</h3>
                  <p className="text-navy-600 text-sm">Enter it below and get <span className="text-gold font-bold">10% off</span> any paid app. This is a customer discount, separate from the <a href="/partners" className="text-gold underline hover:no-underline">Partner Program</a> where you earn by reselling.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <FaTag className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400 w-4 h-4" />
                  <input
                    type="text"
                    value={globalPartnerCode}
                    onChange={(e) => setGlobalPartnerCode(e.target.value.toUpperCase())}
                    placeholder="e.g. PARTNER-SARAH"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border border-gold/30 text-navy-900 placeholder-navy-400 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                  />
                </div>
                <span className="text-sm font-bold flex items-center gap-1 whitespace-nowrap" aria-live="polite">
                  {referral.status === 'checking' && <span className="text-navy-500">Checking...</span>}
                  {codeActive && <span className="text-emerald-600 flex items-center gap-1"><FaCheckCircle size={14} /> {referral.percent}% off active</span>}
                  {referral.status === 'invalid' && <span className="text-red-600">Code not found</span>}
                  {referral.status === 'error' && <span className="text-navy-500">Checked at checkout</span>}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Grouped Products - with Pricing-style cards */}
        <div className="space-y-16 mb-16">
          {productCategories.map((category) => {
            const categoryProducts = category.products.map(id => getProductById(id)).filter(Boolean);
            if (categoryProducts.length === 0) return null;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* Category Header - SOLID NAVY */}
                <div className={`flex items-center gap-3 mb-6 px-5 py-3.5 rounded-xl ${category.bgColor} ${category.borderColor} border`}>
                  <category.icon className={`w-5 h-5 ${category.color}`} />
                  <h3 className={`text-lg font-bold tracking-wide ${category.color}`}>{category.title}</h3>
                  <div className="h-px flex-1 bg-gold/20" />
                </div>

                {/* Products Grid - PRICING-STYLE CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {categoryProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className={`bg-white rounded-2xl overflow-hidden shadow-lg border-2 ${product.available ? 'border-transparent hover:border-gold/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : 'border-gray-200 opacity-70'} ${product.popular ? 'scale-105 shadow-2xl' : ''}`}
                    >
                      <div className="relative h-44 overflow-hidden" style={{ background: productVisuals[product.id]?.tint || '#F3EFE4' }}>
                        {productVisuals[product.id] ? (
                          <img
                            src={productVisuals[product.id].img}
                            alt={product.name + ' screenshot'}
                            loading="lazy"
                            className="absolute left-6 top-8 w-[118%] max-w-none rounded-tl-xl shadow-2xl shadow-navy-900/20"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <product.icon className="w-14 h-14 text-navy-900/15" />
                          </div>
                        )}
                        {(product.popular || product.badge) && (
                          <span className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full ${product.popular ? 'bg-gold text-navy-900' : product.badgeColor + ' text-white'}`}>
                            {product.popular ? 'Most Popular' : product.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-6">
                      <h4 className="text-xl font-bold text-navy-900 mb-1">{product.name}</h4>
                      <p className="text-xs text-gold font-semibold uppercase tracking-wider mb-3">
                        {product.subtitle}
                      </p>
                      <div className="text-3xl font-bold text-navy-900 mb-2">
                        {codeActive && product.price > 0 ? (
                          <div className="flex items-center gap-2">
                            <span className="text-lg text-navy-400 line-through">{product.priceLabel}</span>
                            <span className="text-emerald-600">{formatPrice(discountedPrice(product.price))}</span>
                          </div>
                        ) : (
                          product.priceLabel
                        )}
                      </div>
                      <p className="text-sm text-navy-600 mb-4 leading-relaxed">{product.description}</p>
                      <ul className="space-y-2 mb-6">
                        {product.features.map((feature, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-navy-700">
                            <FaCheckCircle className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={product.available ? (product.orderUrl || buildOrderUrl(product, globalPartnerCode)) : '#products'}
                        target={getButtonTarget(product)}
                        rel={product.available && !product.orderUrl?.startsWith('/') ? "noopener noreferrer" : ""}
                        className={`block text-center py-3 rounded-xl font-bold transition-all duration-300 ${
                          !product.available
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : product.popular
                              ? 'bg-navy-900 text-gold hover:bg-navy-800'
                              : 'bg-gold/10 text-navy-900 border border-gold/30 hover:bg-gold/20'
                        }`}
                      >
                        <span className="flex items-center justify-center gap-2">
                          {getButtonText(product)}
                          {product.available && <FaArrowRight className="w-4 h-4" />}
                        </span>
                      </a>
                      {codeActive && product.price > 0 && product.available && (
                        <p className="text-emerald-600 text-xs mt-2 font-medium text-center">
                          <FaTag className="inline mr-1" size={10} />
                          Referral code applied: 10% off
                        </p>
                      )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ReceiptSnap vs PayAbility Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/60 backdrop-blur-md rounded-2xl shadow-xl border border-gold/20 p-8 md:p-12 mb-16"
        >
          <div className="text-center mb-10">
            <span className="text-gold font-script text-xl mb-2 block">Two Financial Systems. Two Different Jobs.</span>
            <h3 className="text-3xl font-bold tracking-tight text-navy-900 mb-3">ReceiptSnap vs PayAbility</h3>
            <p className="text-navy-600 max-w-xl mx-auto">Both handle money, but solve completely different problems. Here&apos;s how to choose.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* ReceiptSnap */}
            <div className="bg-amber-50/80 backdrop-blur-sm rounded-xl p-8 border-2 border-amber-200/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl flex items-center justify-center text-white">
                  <FaReceipt size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-navy-900">ReceiptSnap</h4>
                  <p className="text-amber-600 font-bold">
                    {codeActive ? formatPrice(discountedPrice(299)) : 'R299'} · one time
                    {codeActive && <span className="text-navy-400 text-sm line-through ml-2">R299</span>}
                  </p>
                </div>
              </div>
              <p className="text-navy-600 mb-6 text-sm leading-relaxed">
                <strong>You buy things and need proof.</strong> ReceiptSnap captures, reads, and categorizes every receipt you photograph. Built for business owners who need clean expense records for SARS, bookkeepers, or tax season.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-amber-500 flex-shrink-0" size={14} /> Snap receipts with your phone
                </li>
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-amber-500 flex-shrink-0" size={14} /> AI extracts date, vendor, amount
                </li>
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-amber-500 flex-shrink-0" size={14} /> Auto-categorize expenses
                </li>
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-amber-500 flex-shrink-0" size={14} /> Export CSV for your accountant
                </li>
              </ul>
              <div className="bg-white/80 rounded-lg p-4 border border-amber-100 mb-4">
                <p className="text-xs text-navy-500 font-medium">Best for:</p>
                <p className="text-sm text-navy-700">Freelancers, small businesses, anyone who needs to track expenses and stay SARS-compliant.</p>
              </div>
              <a
                href="/receiptsnap"
                className="block w-full text-center py-3 rounded-xl font-bold bg-amber-500 hover:bg-amber-600 text-white transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FaArrowRight /> Learn More About ReceiptSnap
              </a>
            </div>

            {/* PayAbility */}
            <div className="bg-cyan-50/80 backdrop-blur-sm rounded-xl p-8 border-2 border-cyan-200/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white">
                  <FaFileInvoice size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-navy-900">PayAbility</h4>
                  <p className="text-cyan-600 font-bold">
                    {codeActive ? formatPrice(discountedPrice(499)) : 'R499'} · one time
                    {codeActive && <span className="text-navy-400 text-sm line-through ml-2">R499</span>}
                  </p>
                </div>
              </div>
              <p className="text-navy-600 mb-6 text-sm leading-relaxed">
                <strong>You sell things and need to get paid.</strong> PayAbility is a full invoicing system. Send invoices and quotes, add payment links, track payments, and know exactly who owes you what. It runs from your own private link, and your data stays in your own Google Sheet.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-cyan-500 flex-shrink-0" size={14} /> Generate branded PDF invoices
                </li>
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-cyan-500 flex-shrink-0" size={14} /> Email invoices with the PDF attached
                </li>
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-cyan-500 flex-shrink-0" size={14} /> Track payment status & overdue
                </li>
                <li className="flex items-center gap-2 text-sm text-navy-700">
                  <FaCheckCircle className="text-cyan-500 flex-shrink-0" size={14} /> VAT reports & monthly summaries
                </li>
              </ul>
              <div className="bg-white/80 rounded-lg p-4 border border-cyan-100 mb-4">
                <p className="text-xs text-navy-500 font-medium">Best for:</p>
                <p className="text-sm text-navy-700">Service businesses, agencies, consultants, anyone who invoices clients and needs cash flow visibility.</p>
              </div>
              <a
                href="/payability"
                className="block w-full text-center py-3 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-600 text-white transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FaArrowRight /> Learn More About PayAbility
              </a>
            </div>
          </div>

          <div className="mt-8 text-center bg-gold-pale/30 rounded-xl p-6 border border-gold/20">
            <p className="text-navy-700 font-medium mb-2">
              <FaBalanceScale className="inline mr-2 text-gold" size={18} />
              The Simple Rule
            </p>
            <p className="text-navy-600 text-sm max-w-2xl mx-auto">
              <strong>ReceiptSnap</strong> governs what leaves your business. <strong>PayAbility</strong> governs what comes back in. Most operations eventually need both, they&apos;re built to run side by side inside the same Workspace.
            </p>
          </div>
        </motion.div>

        {/* Adaptability White-Label Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl shadow-2xl p-8 md:p-12 mb-16 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl"></div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-gold/20 text-gold px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-gold/30">
                Done with you
              </span>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Any app, with your name on it.
              </h3>
              <p className="text-cream/80 text-lg mb-6 leading-relaxed">
                With Adaptability we put your logo, colours and business name on one of our apps, bring your existing records across and walk you through it on a video call. It looks like it was built just for you.
              </p>
              <div className="bg-white/10 rounded-xl p-6 border border-white/10 mb-6 backdrop-blur-sm">
                <p className="text-gold font-bold mb-2">Example:</p>
                <p className="text-cream/80 text-sm">
                  Scalability (CRM Pro) + Adaptability setup = <span className="text-gold font-bold">Your own custom CRM</span> for just <span className="text-gold font-bold">R1,498 total</span>
                </p>
                <p className="text-cream/60 text-xs mt-2">
                  That is R499 for the app and R999 for the setup.
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-cream/80">
                  <FaCheckCircle className="text-gold flex-shrink-0" size={16} />
                  Your logo, colours and business name on every sheet
                </li>
                <li className="flex items-center gap-3 text-cream/80">
                  <FaCheckCircle className="text-gold flex-shrink-0" size={16} />
                  Your existing records brought across
                </li>
                <li className="flex items-center gap-3 text-cream/80">
                  <FaCheckCircle className="text-gold flex-shrink-0" size={16} />
                  A 30 minute video walkthrough
                </li>
                <li className="flex items-center gap-3 text-cream/80">
                  <FaCheckCircle className="text-gold flex-shrink-0" size={16} />
                  R999 once, per app
                </li>
              </ul>
              <a
                href="/adaptability"
                className="inline-flex items-center gap-2 bg-gold hover:bg-[#c4a030] text-navy-900 px-8 py-4 rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-gold/30"
              >
                <FaShoppingCart /> See how Adaptability works · {codeActive ? formatPrice(discountedPrice(999)) : 'R999'}
              </a>
              {codeActive && (
                <p className="text-emerald-400 text-sm mt-2">
                  <FaTag className="inline mr-1" size={10} /> Referral code applied: 10% off
                </p>
              )}
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
                <div className="text-center mb-6">
                  <p className="text-gold font-script text-xl">White-Label Example</p>
                  <p className="text-cream/60 text-sm">What your custom system could look like</p>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center text-gold font-bold text-sm">
                        YOUR
                      </div>
                      <div>
                        <p className="text-navy-900 font-bold text-sm">Your Business CRM</p>
                        <p className="text-navy-500 text-xs">Powered by AbilitySuite&trade;</p>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full mb-2"></div>
                    <div className="h-2 bg-gray-100 rounded-full w-3/4"></div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center text-gold font-bold text-sm">
                        YOUR
                      </div>
                      <div>
                        <p className="text-navy-900 font-bold text-sm">Your Business Invoice System</p>
                        <p className="text-navy-500 text-xs">Powered by AbilitySuite&trade;</p>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full mb-2"></div>
                    <div className="h-2 bg-gray-100 rounded-full w-2/3"></div>
                  </div>
                </div>
                <p className="text-center text-cream/40 text-xs mt-4">
                  * Visual mockup. Actual branding uses your real assets
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Form CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white/60 backdrop-blur-md rounded-2xl p-8 text-center border border-gold/20 shadow-lg"
        >
          <h3 className="text-2xl font-bold tracking-tight text-navy-900 mb-4">
            Ready to order?
          </h3>
          <p className="text-navy-600 max-w-lg mx-auto mb-6">
            Pick your apps, fill in your details and pay by card, bank transfer or QR code.
            Your licence keys are emailed to you within 24 hours.
          </p>

          {codeActive && (
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-600 px-4 py-2 rounded-full text-sm font-bold mb-4 border border-emerald-500/30">
              <FaTag size={12} /> Referral code <span className="uppercase">{globalPartnerCode}</span> active: 10% off at checkout
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href={buildOrderUrl({ name: 'Multiple Modules', subtitle: 'Custom Order', price: 0, orderUrl: null }, globalPartnerCode)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold hover:bg-[#c4a030] text-navy-900 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-gold/30"
            >
              <FaShoppingCart /> Order Now, One Form for Everything
            </a>
          </div>

          {!codeActive && (
            <p className="text-navy-400 text-sm">
              <FaTag className="inline mr-1" size={10} />
              Have a referral code? <button onClick={() => document.querySelector('input[placeholder*="PARTNER"]').scrollIntoView({ behavior: 'smooth' })} className="text-gold underline hover:no-underline">Enter it above</button> for 10% off.
            </p>
          )}
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-navy-900/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={closeModal}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`bg-gradient-to-r ${selectedProduct.color} p-6 text-white relative`}>
              <button onClick={closeModal} className="absolute top-4 right-4 text-white/70 hover:text-white">
                <FaTimes size={20} />
              </button>
              <selectedProduct.icon className="w-12 h-12 mb-3 opacity-90" />
              <h3 className="text-2xl font-bold">{selectedProduct.name}</h3>
              <p className="text-white/80">{selectedProduct.subtitle}</p>
            </div>

            <div className="p-6">
              <p className="text-navy-700 mb-4">{selectedProduct.description}</p>
              <p className="text-navy-400 text-sm italic mb-6">&quot;{selectedProduct.tagline}&quot;</p>

              <h4 className="font-bold text-navy-900 mb-3">Features:</h4>
              <ul className="space-y-2 mb-6">
                {selectedProduct.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-navy-600">
                    <FaCheckCircle className="text-gold flex-shrink-0" size={14} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between mb-4 p-4 bg-gold-pale/30 rounded-xl">
                <span className="text-navy-600 text-sm">Price</span>
                {codeActive && selectedProduct.price > 0 ? (
                  <div className="text-right">
                    <span className="text-lg text-navy-400 line-through block">{selectedProduct.priceLabel}</span>
                    <span className="text-3xl font-bold text-emerald-600">{formatPrice(discountedPrice(selectedProduct.price))}</span>
                  </div>
                ) : (
                  <span className="text-3xl font-bold text-gold">{selectedProduct.priceLabel}</span>
                )}
              </div>

              {codeActive && selectedProduct.price > 0 && (
                <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2">
                  <FaTag className="text-emerald-500" size={14} />
                  <span className="text-emerald-700 text-sm font-medium">
                    Referral code <span className="font-bold uppercase">{globalPartnerCode}</span> applied: 10% off
                  </span>
                </div>
              )}

              {/* Partner Code Input in Modal */}
              <div className="mb-6">
                <label className="text-navy-600 text-sm font-medium mb-2 block">Referral Code (optional)</label>
                <div className="relative">
                  <FaTag className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400 w-4 h-4" />
                  <input
                    type="text"
                    value={partnerCode}
                    onChange={(e) => setPartnerCode(e.target.value.toUpperCase())}
                    placeholder="Enter code for 10% off"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-navy-200 text-navy-900 placeholder-navy-400 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                  />
                </div>
                {partnerCode.trim() && !codeActive && (
                  <p className="text-emerald-600 text-xs mt-2 font-medium">
                    <FaCheckCircle className="inline mr-1" size={10} /> We check your code at checkout, and 10% comes off if it is valid
                  </p>
                )}
              </div>

              {selectedProduct.id === 'connectability' ? (
                <a
                  href="/connectability"
                  className="block w-full bg-emerald-500 hover:bg-emerald-600 text-white text-center py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <FaArrowRight /> Learn More and Get It Free
                </a>
              ) : selectedProduct.orderUrl && selectedProduct.orderUrl.startsWith('/') ? (
                <a
                  href={selectedProduct.orderUrl}
                  className="block w-full bg-gold hover:bg-[#c4a030] text-navy-900 text-center py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <FaArrowRight /> Learn More
                </a>
              ) : (
                <a
                  href={buildOrderUrl(selectedProduct, partnerCode || globalPartnerCode)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gold hover:bg-[#c4a030] text-navy-900 text-center py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <FaShoppingCart /> Order {selectedProduct.name}
                </a>
              )}
              <p className="text-center text-navy-400 text-xs mt-3">
                You can add more apps on the order form
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}