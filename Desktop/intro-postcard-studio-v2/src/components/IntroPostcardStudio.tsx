import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { toPng } from 'html-to-image';
import {
  RotateCw,
  Download,
  Link2,
  Check,
  ImagePlus,
  Sparkles,
  Stamp,
  Sliders,
  Smile,
  HeartHandshake,
  Plus,
  X,
  LayoutGrid,
} from 'lucide-react';
import {
  IntroPostcardData,
  DEFAULT_INTRO_CARD,
  CardStyleId,
  CardLayout,
  PhotoFrame,
  BadgeIcon,
  PlacedSticker,
  RgbColor,
} from '../types/postcard';
import {
  STYLE_THEMES,
  AVATAR_EMOJIS,
  BADGE_OPTIONS,
  STICKER_PALETTE,
} from '../utils/presets';
import { encodeIntroCardToUrl } from '../utils/share';
import { playFlipSound, playStampSound } from '../utils/sound';
import { IntroPostcardCanvas } from './IntroPostcardCanvas';

type StudioTab = 'rgb_style' | 'profile_layout' | 'skills_likes' | 'stickers';

export function IntroPostcardStudio() {
  const [data, setData] = useState<IntroPostcardData>(DEFAULT_INTRO_CARD);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState<StudioTab>('rgb_style');
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [newSkill, setNewSkill] = useState('');
  const [newFav, setNewFav] = useState('');

  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const switchSide = (flipToBack: boolean, tab?: StudioTab) => {
    if (isFlipped !== flipToBack) {
      playFlipSound();
      setIsFlipped(flipToBack);
    }
    if (tab) setActiveTab(tab);
  };

  const handleSelectStyle = (styleId: CardStyleId) => {
    const preset = STYLE_THEMES[styleId];
    setData((prev) => ({
      ...prev,
      styleId,
      customRgb: preset.defaultRgb,
      customRgbSecondary: preset.defaultRgb2,
      enableRgbBorder: preset.category === 'RGB',
    }));
  };

  const handleRgbChange = (
    target: 'customRgb' | 'customRgbSecondary',
    channel: keyof RgbColor,
    val: number
  ) => {
    setData((prev) => ({
      ...prev,
      styleId: 'customRgb',
      [target]: {
        ...prev[target],
        [channel]: Math.max(0, Math.min(255, val)),
      },
    }));
  };

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setData((prev) => ({
        ...prev,
        customPhotoUrl: reader.result as string,
      }));
      switchSide(false);
    };
    reader.readAsDataURL(file);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (!trimmed || data.skills.includes(trimmed)) return;
    setData((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  const handleAddFavorite = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFav.trim();
    if (!trimmed || data.favorites.includes(trimmed)) return;
    setData((prev) => ({ ...prev, favorites: [...prev.favorites, trimmed] }));
    setNewFav('');
  };

  const handleRemoveFavorite = (favToRemove: string) => {
    setData((prev) => ({
      ...prev,
      favorites: prev.favorites.filter((f) => f !== favToRemove),
    }));
  };

  const handleAddSticker = (emoji: string, label: string) => {
    switchSide(false);
    const newSticker: PlacedSticker = {
      id: `stk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      emoji,
      label,
      x: Math.round((Math.random() - 0.5) * 140),
      y: Math.round((Math.random() - 0.5) * 90),
      scale: 1.15,
      rotate: Math.round((Math.random() - 0.5) * 24),
    };
    setData((prev) => ({
      ...prev,
      stickers: [...prev.stickers, newSticker],
    }));
  };

  const handleUpdateSticker = (id: string, partial: Partial<PlacedSticker>) => {
    setData((prev) => ({
      ...prev,
      stickers: prev.stickers.map((s) => (s.id === id ? { ...s, ...partial } : s)),
    }));
  };

  const handleRemoveSticker = (id: string) => {
    setData((prev) => ({
      ...prev,
      stickers: prev.stickers.filter((s) => s.id !== id),
    }));
  };

  const handleToggleStamp = () => {
    playStampSound();
    setData((prev) => ({ ...prev, isStamped: !prev.isStamped }));
  };

  const handleExportCurrentSide = async () => {
    const targetNode = isFlipped ? backRef.current : frontRef.current;
    if (!targetNode) return;
    try {
      setExporting(true);
      const dataUrl = await toPng(targetNode, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `${data.displayName.toLowerCase().replace(/\s+/g, '-')}-rgb-postcard-${
        isFlipped ? 'back' : 'front'
      }.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setExporting(false);
    }
  };

  const handleCopyShareLink = async () => {
    const url = encodeIntroCardToUrl(data);
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const { r: r1, g: g1, b: b1 } = data.customRgb;
  const { r: r2, g: g2, b: b2 } = data.customRgbSecondary;

  return (
    <div className="safe-bottom min-h-screen bg-neutral-950 text-neutral-100">
      {/* Top Navbar */}
      <header className="border-b border-white/10 bg-neutral-950/80 px-3 py-3 backdrop-blur-md sm:px-4 sm:py-3.5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5">
            <div className="animate-rgb-border flex h-9 w-9 items-center justify-center rounded-xl font-bold text-neutral-950 shadow-md">
              <Sparkles className="h-5 w-5 text-white drop-shadow" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">
                Intro Postcard <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">RGB Studio</span>
              </h1>
              <p className="hidden text-[11px] text-neutral-400 sm:block">
                ปรับสี RGB ได้อิสระ เลือก Layout หลากหลาย ใส่รูป ความถนัด สิ่งที่ชอบ และแชร์ลิงก์
              </p>
            </div>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handleExportCurrentSide}
              disabled={exporting}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-white/15 active:scale-95 disabled:opacity-50 sm:flex-none sm:px-3.5"
            >
              <Download className="h-3.5 w-3.5 text-cyan-300" />
              {exporting
                ? 'กำลังบันทึก...'
                : `เซฟรูป (${isFlipped ? 'ด้านหลัง' : 'ด้านหน้า'})`}
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              style={{ backgroundColor: `rgb(${r1}, ${g1}, ${b1})` }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-neutral-950 shadow-lg transition hover:opacity-90 active:scale-95 sm:flex-none sm:px-4"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
              {copied ? 'คัดลอกลิงก์แล้ว!' : 'แชร์ลิงก์แนะนำตัว'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="mx-auto grid max-w-6xl gap-5 px-3 py-4 sm:gap-8 sm:px-4 sm:py-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive 3D Stage */}
        <div className="flex flex-col items-center lg:sticky lg:top-8 lg:col-span-7">
          <div className="mb-3 flex w-full items-center gap-1 rounded-full border border-white/10 bg-neutral-900/90 p-1 text-[10px] sm:mb-4 sm:w-auto sm:text-xs">
            <button
              type="button"
              onClick={() => switchSide(false)}
              className={`flex-1 rounded-full px-2 py-2 font-semibold transition sm:flex-none sm:px-4 sm:py-1.5 ${
                !isFlipped
                  ? 'bg-white text-neutral-950'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              ด้านหน้า (รูป & สไตล์ RGB)
            </button>
            <button
              type="button"
              onClick={() => switchSide(true)}
              className={`flex-1 rounded-full px-2 py-2 font-semibold transition sm:flex-none sm:px-4 sm:py-1.5 ${
                isFlipped
                  ? 'bg-white text-neutral-950'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              ด้านหลัง (ถนัดอะไร & ชอบอะไร)
            </button>
          </div>

          <IntroPostcardCanvas
            data={data}
            isFlipped={isFlipped}
            isEditable={true}
            frontRef={frontRef}
            backRef={backRef}
            onUpdateSticker={handleUpdateSticker}
            onRemoveSticker={handleRemoveSticker}
            onToggleStamp={handleToggleStamp}
          />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-neutral-400">
            <button
              type="button"
              onClick={() => switchSide(!isFlipped)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 font-medium text-neutral-200 transition hover:bg-white/10 active:scale-95"
            >
              <RotateCw className="h-3.5 w-3.5 text-cyan-400" />
              พลิกการ์ด 3D
            </button>
            <span>
              {!isFlipped
                ? '💡 ลากสติกเกอร์บนการ์ดได้อิสระ • ดับเบิลคลิกสติกเกอร์เพื่อลบ'
                : '💡 กดปุ่ม "ปั๊มตรารับรอง" บนการ์ดเพื่อประทับตรา'}
            </span>
          </div>
        </div>

        {/* Right: Studio Controls Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/10 bg-neutral-900/85 p-3 shadow-2xl backdrop-blur-md sm:rounded-3xl sm:p-5 lg:col-span-5"
        >
          {/* 4 Navigation Tabs */}
          <div className="grid grid-cols-4 gap-1 rounded-2xl bg-neutral-950 p-1.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('rgb_style')}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition ${
                activeTab === 'rgb_style'
                  ? 'bg-neutral-800 text-cyan-300 shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>สี RGB</span>
            </button>

            <button
              type="button"
              onClick={() => switchSide(false, 'profile_layout')}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition ${
                activeTab === 'profile_layout'
                  ? 'bg-neutral-800 text-cyan-300 shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>รูป & รูปแบบ</span>
            </button>

            <button
              type="button"
              onClick={() => switchSide(true, 'skills_likes')}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition ${
                activeTab === 'skills_likes'
                  ? 'bg-neutral-800 text-cyan-300 shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>ถนัด & ชอบ</span>
            </button>

            <button
              type="button"
              onClick={() => switchSide(false, 'stickers')}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition ${
                activeTab === 'stickers'
                  ? 'bg-neutral-800 text-cyan-300 shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Smile className="h-3.5 w-3.5" />
              <span>สติกเกอร์</span>
            </button>
          </div>

          {/* ==================== TAB 1: RGB & STYLE PRESETS ==================== */}
          {activeTab === 'rgb_style' && (
            <div className="mt-5 space-y-5">
              {/* 8 Preset Styles */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300">
                  เลือกสไตล์สี (RGB & Classic Presets)
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(Object.keys(STYLE_THEMES) as CardStyleId[]).map((id) => {
                    const st = STYLE_THEMES[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSelectStyle(id)}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${
                          data.styleId === id
                            ? 'border-cyan-400 bg-cyan-400/12 text-white'
                            : 'border-white/10 bg-neutral-950 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <span
                          className={`h-5 w-5 shrink-0 rounded-full border border-white/30 ${st.swatchClass}`}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">{st.name}</p>
                          <p className="truncate text-[10px] opacity-70">{st.subtitle}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RGB Sliders (Primary + Secondary) */}
              <div className="space-y-3 rounded-2xl border border-white/10 bg-neutral-950/80 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    ปรับค่าสีหลัก RGB ({r1}, {g1}, {b1})
                  </span>
                  <span
                    style={{ backgroundColor: `rgb(${r1}, ${g1}, ${b1})` }}
                    className="h-4 w-8 rounded-md border border-white/30"
                  />
                </div>

                {(
                  [
                    { key: 'r', label: 'R', accent: 'accent-rose-500', val: r1 },
                    { key: 'g', label: 'G', accent: 'accent-emerald-400', val: g1 },
                    { key: 'b', label: 'B', accent: 'accent-cyan-400', val: b1 },
                  ] as const
                ).map((ch) => (
                  <div key={ch.key} className="flex items-center gap-2.5 text-xs">
                    <span className="w-4 font-mono-code font-bold text-neutral-400">
                      {ch.label}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={255}
                      value={ch.val}
                      onChange={(e) =>
                        handleRgbChange('customRgb', ch.key, Number(e.target.value))
                      }
                      className={`h-1.5 flex-1 cursor-pointer rounded-lg bg-neutral-800 ${ch.accent}`}
                    />
                    <span className="w-7 text-right font-mono-code text-[11px] text-neutral-300">
                      {ch.val}
                    </span>
                  </div>
                ))}

                {/* Secondary RGB Accent */}
                <div className="border-t border-white/10 pt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-300">
                      สีรอง RGB Accent ({r2}, {g2}, {b2})
                    </span>
                    <span
                      style={{ backgroundColor: `rgb(${r2}, ${g2}, ${b2})` }}
                      className="h-4 w-8 rounded-md border border-white/30"
                    />
                  </div>
                  {(
                    [
                      { key: 'r', label: 'R', accent: 'accent-rose-500', val: r2 },
                      { key: 'g', label: 'G', accent: 'accent-emerald-400', val: g2 },
                      { key: 'b', label: 'B', accent: 'accent-cyan-400', val: b2 },
                    ] as const
                  ).map((ch) => (
                    <div key={ch.key} className="mt-1.5 flex items-center gap-2.5 text-xs">
                      <span className="w-4 font-mono-code font-bold text-neutral-400">
                        {ch.label}
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={255}
                        value={ch.val}
                        onChange={(e) =>
                          handleRgbChange('customRgbSecondary', ch.key, Number(e.target.value))
                        }
                        className={`h-1.5 flex-1 cursor-pointer rounded-lg bg-neutral-800 ${ch.accent}`}
                      />
                      <span className="w-7 text-right font-mono-code text-[11px] text-neutral-300">
                        {ch.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RGB Border Toggle & Glow Slider */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-neutral-950/80 p-3.5">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-white">
                  <input
                    type="checkbox"
                    checked={data.enableRgbBorder}
                    onChange={(e) =>
                      setData({ ...data, enableRgbBorder: e.target.checked })
                    }
                    className="h-4 w-4 rounded accent-cyan-400"
                  />
                  เปิดขอบรุ้ง RGB วิ่งรอบการ์ด
                </label>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-neutral-400">แสงฟุ้ง</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={data.glowIntensity}
                    onChange={(e) =>
                      setData({ ...data, glowIntensity: Number(e.target.value) })
                    }
                    className="w-20 accent-fuchsia-400"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 2: PROFILE & LAYOUT ==================== */}
          {activeTab === 'profile_layout' && (
            <div className="mt-5 space-y-4">
              {/* 4 Card Layouts */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300">
                  รูปแบบการจัดวางการ์ด (Card Layout)
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'classic', label: 'Classic Split (ซ้าย-ขวา)' },
                      { id: 'centerHero', label: 'Center Hero (กึ่งกลาง)' },
                      { id: 'bento', label: 'Bento Grid (กล่องโมเดิร์น)' },
                      { id: 'idBadge', label: 'Creator ID Pass (บัตรสมาชิก)' },
                    ] as { id: CardLayout; label: string }[]
                  ).map((ly) => (
                    <button
                      key={ly.id}
                      type="button"
                      onClick={() => setData({ ...data, layout: ly.id })}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                        data.layout === ly.id
                          ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                          : 'border-white/10 bg-neutral-950 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {ly.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Upload + Avatar */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-neutral-300">
                    รูปโปรไฟล์ / อวาตาร์
                  </label>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    อัปโหลดรูปตัวเอง
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUploadPhoto}
                    className="hidden"
                  />
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {AVATAR_EMOJIS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() =>
                        setData({
                          ...data,
                          avatarEmoji: em,
                          customPhotoUrl: undefined,
                        })
                      }
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border text-lg transition ${
                        !data.customPhotoUrl && data.avatarEmoji === em
                          ? 'border-cyan-400 bg-cyan-400/20 scale-105'
                          : 'border-white/10 bg-neutral-950 opacity-75 hover:opacity-100'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Frame */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300">
                  กรอบรูปโปรไฟล์
                </label>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  {(
                    [
                      { id: 'rounded', label: 'Rounded' },
                      { id: 'polaroid', label: 'Polaroid' },
                      { id: 'circle', label: 'Circle' },
                      { id: 'hexagon', label: 'Tilted' },
                    ] as { id: PhotoFrame; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setData({ ...data, photoFrame: f.id })}
                      className={`rounded-xl border py-1.5 text-xs font-medium transition ${
                        data.photoFrame === f.id
                          ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                          : 'border-white/10 bg-neutral-950 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name, Role, Tagline */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-neutral-400">ชื่อ / ชื่อเล่น</label>
                    <input
                      type="text"
                      value={data.displayName}
                      onChange={(e) => setData({ ...data, displayName: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-400">ตำแหน่ง / บทบาท</label>
                    <input
                      type="text"
                      value={data.roleTitle}
                      onChange={(e) => setData({ ...data, roleTitle: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400">คำแนะนำตัวสั้น ๆ</label>
                  <input
                    type="text"
                    value={data.tagline}
                    onChange={(e) => setData({ ...data, tagline: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-400">สไตล์นิสัย / แนวไหน</label>
                  <input
                    type="text"
                    value={data.personalityStyle}
                    onChange={(e) =>
                      setData({ ...data, personalityStyle: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 3: SKILLS & FAVORITES ==================== */}
          {activeTab === 'skills_likes' && (
            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300">
                  แนะนำตัวเพิ่มเติม (About Me)
                </label>
                <textarea
                  rows={2}
                  value={data.bio}
                  onChange={(e) => setData({ ...data, bio: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {/* Skills */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300">
                  สิ่งที่ถนัด / สกิล (What I&apos;m Good At)
                </label>
                <form onSubmit={handleAddSkill} className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    placeholder="พิมพ์เพิ่มเช่น React, ถ่ายรูป, ตัดต่อ..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="flex-1 rounded-xl border border-white/10 bg-neutral-950 px-3 py-1.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    เพิ่ม
                  </button>
                </form>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {data.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-200"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-cyan-200/70 hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Favorites */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300">
                  สิ่งที่ชอบ / งานอดิเรก (Things I Love)
                </label>
                <form onSubmit={handleAddFavorite} className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    placeholder="พิมพ์เพิ่มเช่น กาแฟดริป, เพลงอินดี้, แมว..."
                    value={newFav}
                    onChange={(e) => setNewFav(e.target.value)}
                    className="flex-1 rounded-xl border border-white/10 bg-neutral-950 px-3 py-1.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    เพิ่ม
                  </button>
                </form>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {data.favorites.map((fav) => (
                    <span
                      key={fav}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-neutral-200"
                    >
                      {fav}
                      <button
                        type="button"
                        onClick={() => handleRemoveFavorite(fav)}
                        className="text-neutral-400 hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact & Location */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs text-neutral-400">ช่องทางติดต่อ / IG / GitHub</label>
                  <input
                    type="text"
                    value={data.contactHandle}
                    onChange={(e) => setData({ ...data, contactHandle: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-400">เมือง / โลเคชัน</label>
                  <input
                    type="text"
                    value={data.location}
                    onChange={(e) => setData({ ...data, location: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 items-end gap-2.5">
                <div>
                  <label className="block text-xs text-neutral-400">แสตมป์ประจำตัว</label>
                  <div className="mt-1 grid grid-cols-4 gap-1.5">
                    {(Object.keys(BADGE_OPTIONS) as BadgeIcon[]).map((bId) => (
                      <button
                        key={bId}
                        type="button"
                        onClick={() => setData({ ...data, badgeIcon: bId })}
                        className={`flex h-9 items-center justify-center rounded-xl border text-base transition ${
                          data.badgeIcon === bId
                            ? 'border-cyan-400 bg-cyan-400/20'
                            : 'border-white/10 bg-neutral-950 opacity-75 hover:opacity-100'
                        }`}
                      >
                        {BADGE_OPTIONS[bId].emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleStamp}
                  className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-fuchsia-400/30 bg-fuchsia-500/15 px-3 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/25 active:scale-95"
                >
                  <Stamp className="h-3.5 w-3.5" />
                  {data.isStamped ? 'ลบตราประทับ' : 'ปั๊มตรารับรอง'}
                </button>
              </div>
            </div>
          )}

          {/* ==================== TAB 4: STICKERS ==================== */}
          {activeTab === 'stickers' && (
            <div className="mt-5 space-y-4">
              <p className="text-xs text-neutral-400">
                คลิกเลือกสติกเกอร์ด้านล่างเพื่อวางบนด้านหน้าโปสการ์ด จากนั้นลากย้ายตำแหน่งได้ตามใจชอบ
              </p>

              <div className="grid grid-cols-5 gap-2.5">
                {STICKER_PALETTE.map((item) => (
                  <button
                    key={item.emoji}
                    type="button"
                    onClick={() => handleAddSticker(item.emoji, item.label)}
                    className="flex aspect-square items-center justify-center rounded-2xl border border-white/10 bg-neutral-950 text-2xl transition hover:scale-105 hover:border-cyan-400/50 hover:bg-neutral-800 active:scale-95"
                  >
                    {item.emoji}
                  </button>
                ))}
              </div>

              {data.stickers.length > 0 && (
                <div className="flex items-center justify-between pt-2 text-xs">
                  <span className="text-neutral-400">
                    สติกเกอร์บนการ์ด ({data.stickers.length} ชิ้น)
                  </span>
                  <button
                    type="button"
                    onClick={() => setData({ ...data, stickers: [] })}
                    className="text-rose-400 hover:underline"
                  >
                    ล้างทั้งหมด
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
