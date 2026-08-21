import {
  Infinity as InfinityIcon,
  Activity, AppWindow, ArrowUp, Atom, Award, BadgeCheck, BarChart3, Binary, Blocks,
  BookOpen, Brain, Briefcase, Bug, Building2, Calendar, CalendarCheck, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, Circle, ClipboardCheck, ClipboardList, Clock,
  Cloud, Code2, Coffee, Compass, Container, Cpu, CreditCard, Database, Download,
  ExternalLink, Eye, FileCheck2, FileCode2, FileText, Files, Fingerprint, FlaskConical,
  Folder, Gauge, Globe, GraduationCap, HandCoins, Handshake, HardHat, Headphones, Heart,
  HeartPulse, Home, Image, IndianRupee, Landmark, Laptop, LayoutDashboard, LayoutTemplate,
  LifeBuoy, Lightbulb, LineChart, Link2, ListChecks, Lock, LogOut, Mail, MapPin, Megaphone,
  Menu, MessageCircle, MessageSquare, Mic, Milestone, Minus, Monitor, MonitorSmartphone,
  Moon, Network, Package, Palette, PenTool, Percent, Phone, PieChart, PlayCircle, Plus,
  Puzzle, Quote, Rocket, Ruler, Search, Send, Server, Settings2, Share2, Shield,
  ShieldCheck, ShoppingCart, Smartphone, Sparkles, SquareCode, Star, Sun, Table2, Tag,
  Target, TerminalSquare, TestTube2, Timer, TrendingUp, Trophy, Truck, User, UserCheck,
  Users, Video, Wallet, Workflow, Wrench, X, Zap,
} from 'lucide-react';


/* ---- brand marks (Lucide no longer ships logos) ---- */
const brand = (path, viewBox = '0 0 24 24') =>
  function BrandIcon({ size = 20, className = '', ...rest }) {
    return (
      <svg viewBox={viewBox} width={size} height={size} fill="currentColor"
           className={`icon ${className}`} aria-hidden focusable="false" {...rest}>
        {path}
      </svg>
    );
  };

const LinkedinIcon = brand(
  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
);
const InstagramIcon = brand(
  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14c-.3.76-.5 1.64-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.9 5.9 0 0 0 1.38 2.13 5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm7.85-10.4a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z" />
);
const FacebookIcon = brand(
  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z" />
);
const YoutubeIcon = brand(
  <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81zM9.55 15.57V8.43L15.82 12z" />
);
const GithubIcon = brand(
  <path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.08-.75.09-.73.09-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3z" />
);

/* Central icon registry. Data files reference icons by name so content stays
   free of component imports, and swapping the icon set touches only this file. */
const REGISTRY = {
  /* services */
  globe: Globe, puzzle: Puzzle, smartphone: Smartphone, palette: Palette, 'trending-up': TrendingUp,
  /* technology groups */
  monitor: Monitor, server: Server, database: Database, rocket: Rocket,
  /* why-us / values */
  'hard-hat': HardHat, users: Users, target: Target, zap: Zap, 'shield-check': ShieldCheck,
  handshake: Handshake, lightbulb: Lightbulb, compass: Compass, heart: Heart, ruler: Ruler,
  /* courses */
  blocks: Blocks, atom: Atom, 'code-2': Code2, coffee: Coffee, binary: Binary,
  'square-code': SquareCode, 'file-code': FileCode2, 'bar-chart': BarChart3, flask: FlaskConical,
  'table-2': Table2, 'pie-chart': PieChart, 'line-chart': LineChart, brain: Brain,
  sparkles: Sparkles, 'message-square': MessageSquare, 'test-tube': TestTube2,
  'clipboard-list': ClipboardList, bug: Bug, 'pen-tool': PenTool, wrench: Wrench, cloud: Cloud,
  cpu: Cpu, container: Container, network: Network, workflow: Workflow, 'terminal-square': TerminalSquare,
  /* internships, careers, portal */
  briefcase: Briefcase, 'graduation-cap': GraduationCap, 'file-text': FileText, files: Files,
  'file-check': FileCheck2, 'clipboard-check': ClipboardCheck, 'list-checks': ListChecks,
  award: Award, trophy: Trophy, 'badge-check': BadgeCheck, mic: Mic, video: Video,
  'user-check': UserCheck, user: User, 'layout-dashboard': LayoutDashboard, folder: Folder,
  calendar: Calendar, 'calendar-check': CalendarCheck, clock: Clock, gauge: Gauge,
  'book-open': BookOpen, 'life-buoy': LifeBuoy, headphones: Headphones, 'hand-coins': HandCoins,
  wallet: Wallet, 'credit-card': CreditCard, home: Home, laptop: Laptop, package: Package,
  'layout-template': LayoutTemplate, 'app-window': AppWindow, image: Image, 'shopping-cart': ShoppingCart,
  truck: Truck, 'heart-pulse': HeartPulse, landmark: Landmark, building: Building2,
  activity: Activity, infinity: InfinityIcon, settings: Settings2, lock: Lock,
  fingerprint: Fingerprint, shield: Shield, eye: Eye, tag: Tag, quote: Quote,
  /* ui chrome */
  search: Search, moon: Moon, sun: Sun, 'arrow-up': ArrowUp, 'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft, 'chevron-right': ChevronRight, 'message-circle': MessageCircle,
  'play-circle': PlayCircle, send: Send, share: Share2, star: Star, check: CheckCircle2,
  phone: Phone, mail: Mail, 'map-pin': MapPin, x: X, 'log-out': LogOut, link: Link2,
  circle: Circle, minus: Minus, plus: Plus, menu: Menu, download: Download,
  'external-link': ExternalLink, percent: Percent, rupee: IndianRupee, timer: Timer,
  devices: MonitorSmartphone, megaphone: Megaphone, milestone: Milestone,
  /* social — brand marks are drawn above, Lucide no longer ships logos */
  linkedin: LinkedinIcon, instagram: InstagramIcon, facebook: FacebookIcon,
  youtube: YoutubeIcon, github: GithubIcon, whatsapp: WhatsAppIcon,
};

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.8, ...rest }) {
  const Cmp = REGISTRY[name] || Sparkles;
  return <Cmp size={size} strokeWidth={strokeWidth} className={`icon ${className}`} aria-hidden focusable="false" {...rest} />;
}

/* WhatsApp has no Lucide glyph — its brand mark is drawn here. */
export function WhatsAppIcon({ size = 24 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden focusable="false">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96s-.47-.15-.67.15-.77.96-.94 1.16-.35.22-.64.07a8.2 8.2 0 0 1-2.44-1.5 9.1 9.1 0 0 1-1.68-2.09c-.18-.3 0-.47.13-.62s.3-.35.45-.52a2 2 0 0 0 .3-.5.55.55 0 0 0 0-.53c0-.15-.67-1.6-.92-2.2s-.48-.5-.67-.51h-.57a1.1 1.1 0 0 0-.79.37 3.32 3.32 0 0 0-1.04 2.47 5.77 5.77 0 0 0 1.21 3.06 13.2 13.2 0 0 0 5.06 4.47c.7.3 1.26.49 1.69.62a4.06 4.06 0 0 0 1.86.12 3.05 3.05 0 0 0 2-1.41 2.47 2.47 0 0 0 .17-1.41c-.07-.13-.27-.2-.57-.35zM12.04 2A9.94 9.94 0 0 0 2.1 11.94a9.83 9.83 0 0 0 1.33 4.96L2 22l5.23-1.37a9.92 9.92 0 0 0 4.8 1.22h.01A9.94 9.94 0 0 0 22 11.94 9.94 9.94 0 0 0 12.04 2zm5.8 15.74a8.24 8.24 0 0 1-5.8 2.4 8.25 8.25 0 0 1-4.2-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.2 8.2 0 0 1-1.26-4.36 8.25 8.25 0 0 1 14.1-5.83 8.16 8.16 0 0 1 2.42 5.84 8.24 8.24 0 0 1-2.49 5.8z" />
    </svg>
  );
}
