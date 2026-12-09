import {
  CalendarDays, Users, Hash, MessageCircle, FileText, BarChart3, ScanSearch, KeyRound, FileEdit, Link2, LineChart,
  Palette, Code2, Smartphone, Languages, Gauge, Rocket, Target, Crosshair, Image, FlaskConical, Activity, Lightbulb,
  LayoutList, Wand2, Mic, Film, PackageCheck, Scissors, Clapperboard, Captions, Droplets, Music, Layers, PenTool,
  Shapes, Share2, Megaphone, Printer, BookOpen, Zap, Clock, Coins, Eye, ShieldCheck, TrendingUp, Heart, Search, Sparkles,
} from 'lucide-react'

// Non-textual configuration for each dedicated service page. Copy lives in locales (servicePages.<key>).
// accent / accent2: per-service colour identity (all within the Visionova Digital violet family)
// hero: 'split' | 'reverse' | 'center'      variants: layout of each content section
// scene: tile list used by the hero illustration (see components/services/Scenes.jsx)
// showcase: tile keys for the "sample deliverables" gallery (see components/services/Tiles.jsx)
export const servicePages = {
  social: {
    accent: '#7FFFD4', accent2: '#00E6B8', hero: 'split',
    variants: { problems: 'rows', includes: 'tabs', process: 'vertical', benefits: 'band' },
    includeIcons: [Lightbulb, CalendarDays, Image, Users, Hash, BarChart3],
    benefitIcons: [CalendarDays, Heart, Clock],
    showcase: ['posts', 'report', 'calendar'],
  },
  seo: {
    accent: '#2DD4BF', accent2: '#5EEAD4', hero: 'center',
    variants: { problems: 'split', includes: 'checklist', process: 'horizontal', benefits: 'split' },
    includeIcons: [ScanSearch, KeyRound, FileEdit, FileText, Link2, LineChart],
    benefitIcons: [Target, TrendingUp, Coins],
    showcase: ['report', 'keywords', 'stat'],
  },
  web: {
    accent: '#00B894', accent2: '#00E6B8', hero: 'reverse',
    variants: { problems: 'columns', includes: 'grid', process: 'horizontal', benefits: 'band' },
    includeIcons: [Palette, Code2, Smartphone, Languages, Gauge, Rocket],
    benefitIcons: [Zap, Target, Layers],
    showcase: ['code', 'report', 'stat'],
  },
  ads: {
    accent: '#34D399', accent2: '#A7F3D0', hero: 'split',
    variants: { problems: 'split', includes: 'tabs', process: 'vertical', benefits: 'split' },
    includeIcons: [Crosshair, Users, Image, FlaskConical, Activity, BarChart3],
    benefitIcons: [TrendingUp, Zap, Coins],
    showcase: ['creatives', 'spend', 'report'],
  },
  aiVideo: {
    accent: '#22D3EE', accent2: '#00E6B8', hero: 'center',
    variants: { problems: 'columns', includes: 'grid', process: 'vertical', benefits: 'band' },
    includeIcons: [FileText, LayoutList, Wand2, Mic, Music, PackageCheck],
    benefitIcons: [Coins, Zap, Sparkles],
    showcase: ['storyboard', 'wave', 'colorwheel'],
  },
  videoEditing: {
    accent: '#14B8A6', accent2: '#7FFFD4', hero: 'reverse',
    variants: { problems: 'rows', includes: 'checklist', process: 'horizontal', benefits: 'split' },
    includeIcons: [Scissors, Clapperboard, Layers, Captions, Droplets, Music],
    benefitIcons: [Eye, ShieldCheck, Clock],
    showcase: ['colorwheel', 'storyboard', 'posts'],
  },
  graphic: {
    accent: '#6EE7B7', accent2: '#00B894', hero: 'split',
    variants: { problems: 'split', includes: 'tabs', process: 'vertical', benefits: 'band' },
    includeIcons: [PenTool, Shapes, Share2, Megaphone, Printer, BookOpen],
    benefitIcons: [Eye, ShieldCheck, Zap],
    showcase: ['poster', 'posts', 'browser'],
  },
}
export const spKeys = Object.keys(servicePages)
