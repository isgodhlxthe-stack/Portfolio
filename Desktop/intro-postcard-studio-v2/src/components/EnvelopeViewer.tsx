import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MailOpen, RotateCw, Sparkles, PenSquare } from 'lucide-react';
import { IntroPostcardData } from '../types/postcard';
import { IntroPostcardCanvas } from './IntroPostcardCanvas';
import { playFlipSound } from '../utils/sound';

interface EnvelopeViewerProps {
  data: IntroPostcardData;
  onCreateOwn: () => void;
}

export function EnvelopeViewer({ data, onCreateOwn }: EnvelopeViewerProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const { r, g, b } = data.customRgb;
  const accentColor = `rgb(${r}, ${g}, ${b})`;

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    playFlipSound();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleFlip = () => {
    playFlipSound();
    setIsFlipped((prev) => !prev);
  };

  return (
    <div className="safe-bottom flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-3 py-6 text-neutral-100 sm:px-4 sm:py-10">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="sealed-envelope"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.06, y: -25 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            className="w-full max-w-md text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-neutral-200">
              <Sparkles className="h-3.5 w-3.5" style={{ color: accentColor }} />
              <span>PERSONAL INTRO POSTCARD</span>
            </div>

            <h1 className="font-serif-display text-3xl font-bold text-white">
              คุณได้รับโปสการ์ดแนะนำตัว!
            </h1>
            <p className="mt-2 text-sm text-neutral-400">
              ส่งมาจาก{' '}
              <span className="font-semibold" style={{ color: accentColor }}>
                {data.displayName}
              </span>{' '}
              ({data.roleTitle})
            </p>

            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.03, rotate: -1 }}
              whileTap={{ scale: 0.97 }}
              style={{
                boxShadow: `0 25px 65px -15px rgba(${r}, ${g}, ${b}, 0.35)`,
              }}
              className="animate-rgb-border group relative mx-auto mt-8 aspect-[3/2] w-full max-w-[390px] rounded-2xl p-[2.5px] cursor-pointer"
            >
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[14px] bg-neutral-900 p-6 text-white">
                <div className="cyber-grid pointer-events-none absolute inset-0 opacity-60" />

                <div
                  style={{ backgroundColor: accentColor }}
                  className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full text-neutral-950 shadow-lg transition-transform duration-300 group-hover:scale-110"
                >
                  <MailOpen className="h-7 w-7" />
                </div>

                <p className="relative z-10 mt-4 text-sm font-bold tracking-wide text-white">
                  แตะเพื่อเปิดซองทำความรู้จัก
                </p>
                <p className="relative z-10 mt-0.5 font-mono-code text-xs text-neutral-400">
                  {data.location}
                </p>
              </div>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="opened-postcard"
            initial={{ opacity: 0, y: 35, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="w-full max-w-2xl"
          >
            <div className="mb-6 text-center">
              <p
                style={{ color: accentColor }}
                className="text-xs font-semibold tracking-widest uppercase"
              >
                {isFlipped ? 'ด้านหลัง (ความถนัด สิ่งที่ชอบ & QR Code)' : 'ด้านหน้า (โปรไฟล์แนะนำตัว)'}
              </p>
              <h2 className="mt-1 text-xl font-bold text-white">
                {data.displayName} — {data.roleTitle}
              </h2>
            </div>

            <IntroPostcardCanvas data={data} isFlipped={isFlipped} isEditable={false} />

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleFlip}
                style={{ backgroundColor: accentColor }}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-neutral-950 shadow-lg transition hover:opacity-90 active:scale-95"
              >
                <RotateCw className="h-4 w-4" />
                {isFlipped ? 'พลิกดูด้านหน้า' : 'พลิกดูสกิล สิ่งที่ชอบ & QR Code'}
              </button>

              <button
                type="button"
                onClick={onCreateOwn}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15 active:scale-95"
              >
                <PenSquare className="h-4 w-4" />
                สร้างโปสการ์ด RGB ของคุณบ้าง
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}