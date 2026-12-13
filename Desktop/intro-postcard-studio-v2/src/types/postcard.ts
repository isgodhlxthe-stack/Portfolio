export type CardStyleId =
  | 'rgbPrism'
  | 'cyberNeon'
  | 'synthwave'
  | 'holographic'
  | 'matrixEmerald'
  | 'customRgb'
  | 'warmPaper'
  | 'cleanLight';

export type CardLayout = 'classic' | 'bento' | 'centerHero' | 'idBadge';
export type PhotoFrame = 'rounded' | 'polaroid' | 'circle' | 'hexagon';
export type BadgeIcon = 'code' | 'design' | 'music' | 'camera';
export type QrMode = 'postcardLink' | 'customUrl';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface PlacedSticker {
  id: string;
  emoji: string;
  label: string;
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

export interface IntroPostcardData {
  // Identity & Visual Style (Front)
  displayName: string;
  roleTitle: string;
  tagline: string;
  styleId: CardStyleId;
  layout: CardLayout;
  photoFrame: PhotoFrame;
  avatarEmoji: string;
  customPhotoUrl?: string;

  // Custom RGB & Glow Controls
  customRgb: RgbColor;
  customRgbSecondary: RgbColor;
  enableRgbBorder: boolean;
  glowIntensity: number; // 0 to 100

  // About & Skills (Back)
  bio: string;
  skills: string[];
  favorites: string[];
  personalityStyle: string;
  location: string;
  contactHandle: string;
  badgeIcon: BadgeIcon;
  isStamped: boolean;
  showQrCode: boolean;
  qrMode: QrMode;
  customQrUrl: string;

  // Interactive stickers on front
  stickers: PlacedSticker[];
}

export const DEFAULT_INTRO_CARD: IntroPostcardData = {
  displayName: 'Alex Dev',
  roleTitle: 'Frontend Developer & Creative Coder',
  tagline: 'ชอบสร้างเว็บที่กดเล่นสนุก สีสันจัดจ้าน และแอนิเมชันลื่น ๆ',
  styleId: 'rgbPrism',
  layout: 'classic',
  photoFrame: 'rounded',
  avatarEmoji: '🧑‍💻',
  customRgb: { r: 0, g: 245, b: 212 },
  customRgbSecondary: { r: 255, g: 0, b: 128 },
  enableRgbBorder: true,
  glowIntensity: 75,
  bio: 'สวัสดีครับ! ยินดีที่ได้รู้จัก ผมชอบออกแบบ UI และเขียน React + TypeScript เวลาว่างชอบนั่งคาเฟ่ ฟังเพลง Synthwave / Lo-fi และปั้น Side Project สนุก ๆ',
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'UI/UX'],
  favorites: ['☕ Iced Americano', '🎧 Synthwave', '🎮 RPG Games', '📷 Street Photo'],
  personalityStyle: 'สายครีเอทีฟ • ชอบเรียนรู้ไว & คุยง่าย',
  location: 'BANGKOK, TH',
  contactHandle: '@alex.dev • github.com/alexdev',
  badgeIcon: 'code',
  isStamped: true,
  showQrCode: true,
  qrMode: 'postcardLink',
  customQrUrl: '',
  stickers: [
    {
      id: 'stk-1',
      emoji: '⚡',
      label: 'Energy',
      x: 195,
      y: -85,
      scale: 1.2,
      rotate: 12,
    },
    {
      id: 'stk-2',
      emoji: '💻',
      label: 'Code',
      x: 185,
      y: 78,
      scale: 1.15,
      rotate: -8,
    },
  ],
};
