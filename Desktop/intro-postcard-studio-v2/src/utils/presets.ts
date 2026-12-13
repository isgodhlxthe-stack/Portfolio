import { CardStyleId, BadgeIcon, RgbColor } from '../types/postcard';

export interface StyleTheme {
  id: CardStyleId;
  name: string;
  category: 'RGB' | 'Classic';
  subtitle: string;
  isDark: boolean;
  defaultRgb: RgbColor;
  defaultRgb2: RgbColor;
  patternClass: string;
  animatedBg?: boolean;
  swatchClass: string;
}

export const STYLE_THEMES: Record<CardStyleId, StyleTheme> = {
  rgbPrism: {
    id: 'rgbPrism',
    name: 'RGB Gaming Prism',
    category: 'RGB',
    subtitle: 'ขอบรุ้ง RGB วิ่งรอบการ์ด + พื้นดำดุดัน',
    isDark: true,
    defaultRgb: { r: 0, g: 245, b: 212 },
    defaultRgb2: { r: 255, g: 0, b: 128 },
    patternClass: 'cyber-grid',
    swatchClass: 'bg-gradient-to-r from-rose-500 via-emerald-400 to-cyan-400',
  },
  cyberNeon: {
    id: 'cyberNeon',
    name: 'Cyberpunk Cyan-Pink',
    category: 'RGB',
    subtitle: 'นีออนฟ้า-ชมพู สไตล์ไซเบอร์พังก์',
    isDark: true,
    defaultRgb: { r: 0, g: 229, b: 255 },
    defaultRgb2: { r: 255, g: 42, b: 133 },
    patternClass: 'dot-matrix',
    swatchClass: 'bg-gradient-to-br from-cyan-400 to-pink-600',
  },
  synthwave: {
    id: 'synthwave',
    name: 'Synthwave 80s Sunset',
    category: 'RGB',
    subtitle: 'ม่วง-ส้มนีออน เรโทรยุค 80s',
    isDark: true,
    defaultRgb: { r: 255, g: 138, b: 0 },
    defaultRgb2: { r: 181, g: 23, b: 158 },
    patternClass: 'cyber-grid',
    swatchClass: 'bg-gradient-to-br from-amber-400 via-fuchsia-600 to-indigo-900',
  },
  holographic: {
    id: 'holographic',
    name: 'Aurora RGB Flow',
    category: 'RGB',
    subtitle: 'พื้นหลังไล่สี RGB เคลื่อนไหวตลอดเวลา',
    isDark: true,
    defaultRgb: { r: 129, g: 140, b: 248 },
    defaultRgb2: { r: 52, g: 211, b: 153 },
    patternClass: 'dot-matrix',
    animatedBg: true,
    swatchClass: 'bg-gradient-to-tr from-violet-600 via-emerald-400 to-rose-500',
  },
  matrixEmerald: {
    id: 'matrixEmerald',
    name: 'Hyper Green Matrix',
    category: 'RGB',
    subtitle: 'เขียวนีออนสายแฮกเกอร์ & Dev',
    isDark: true,
    defaultRgb: { r: 16, g: 255, b: 128 },
    defaultRgb2: { r: 0, g: 180, b: 216 },
    patternClass: 'cyber-grid',
    swatchClass: 'bg-gradient-to-br from-emerald-400 to-teal-900',
  },
  customRgb: {
    id: 'customRgb',
    name: 'Custom RGB Mixer',
    category: 'RGB',
    subtitle: 'ปรับค่า R-G-B และสีรองเองได้อิสระ',
    isDark: true,
    defaultRgb: { r: 168, g: 85, b: 247 },
    defaultRgb2: { r: 56, g: 189, b: 248 },
    patternClass: 'dot-matrix',
    swatchClass: 'bg-[conic-gradient(from_90deg,#ff0000,#00ff00,#0000ff,#ff0000)]',
  },
  warmPaper: {
    id: 'warmPaper',
    name: 'Warm Editorial',
    category: 'Classic',
    subtitle: 'กระดาษครีมอบอุ่น สไตล์นิตยสาร',
    isDark: false,
    defaultRgb: { r: 217, g: 119, b: 6 },
    defaultRgb2: { r: 245, g: 158, b: 11 },
    patternClass: 'paper-grain',
    swatchClass: 'bg-[#FAF6EE]',
  },
  cleanLight: {
    id: 'cleanLight',
    name: 'Clean Minimal',
    category: 'Classic',
    subtitle: 'ขาวคลีน สบายตา มืออาชีพ',
    isDark: false,
    defaultRgb: { r: 59, g: 130, b: 246 },
    defaultRgb2: { r: 99, g: 102, b: 241 },
    patternClass: 'paper-grain',
    swatchClass: 'bg-white',
  },
};

export const AVATAR_EMOJIS = ['🧑‍💻', '👩‍🎨', '🦊', '🐱', '🤖', '🎧', '🚀', '✨', '👾', '🌿'];

export const BADGE_OPTIONS: Record<
  BadgeIcon,
  { label: string; emoji: string; code: string; bg: string }
> = {
  code: {
    label: 'BUILDER',
    emoji: '💻',
    code: 'DEV-01',
    bg: 'from-indigo-600 to-cyan-500',
  },
  design: {
    label: 'CREATOR',
    emoji: '🎨',
    code: 'ART-02',
    bg: 'from-rose-500 to-amber-500',
  },
  music: {
    label: 'VIBES',
    emoji: '🎧',
    code: 'SND-03',
    bg: 'from-purple-600 to-fuchsia-500',
  },
  camera: {
    label: 'EXPLORER',
    emoji: '📷',
    code: 'EXP-04',
    bg: 'from-emerald-500 to-teal-600',
  },
};

export const STICKER_PALETTE = [
  { emoji: '⚡', label: 'Bolt' },
  { emoji: '💻', label: 'Laptop' },
  { emoji: '🌈', label: 'Rainbow' },
  { emoji: '🔥', label: 'Fire' },
  { emoji: '🎧', label: 'Music' },
  { emoji: '👾', label: 'Arcade' },
  { emoji: '✨', label: 'Sparkles' },
  { emoji: '🚀', label: 'Launch' },
  { emoji: '☕', label: 'Coffee' },
  { emoji: '🎨', label: 'Art' },
];
