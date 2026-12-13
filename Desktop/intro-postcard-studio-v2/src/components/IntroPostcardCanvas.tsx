import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MapPin, Sparkles, Stamp } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { IntroPostcardData, PlacedSticker } from '../types/postcard';
import { STYLE_THEMES, BADGE_OPTIONS } from '../utils/presets';
import { encodeIntroCardToUrl } from '../utils/share';

interface IntroPostcardCanvasProps {
  data: IntroPostcardData;
  isFlipped: boolean;
  isEditable?: boolean;
  frontRef?: React.RefObject<HTMLDivElement>;
  backRef?: React.RefObject<HTMLDivElement>;
  onUpdateSticker?: (id: string, partial: Partial<PlacedSticker>) => void;
  onRemoveSticker?: (id: string) => void;
  onToggleStamp?: () => void;
}

export function IntroPostcardCanvas({
  data,
  isFlipped,
  isEditable = true,
  frontRef,
  backRef,
  onUpdateSticker,
  onRemoveSticker,
  onToggleStamp,
}: IntroPostcardCanvasProps) {
  const cardBoundaryRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const theme = STYLE_THEMES[data.styleId] ?? STYLE_THEMES.rgbPrism;
  const badge = BADGE_OPTIONS[data.badgeIcon];

  const { r: r1, g: g1, b: b1 } = data.customRgb;
  const { r: r2, g: g2, b: b2 } = data.customRgbSecondary;
  const rgb1 = `rgb(${r1}, ${g1}, ${b1})`;
  const rgb2 = `rgb(${r2}, ${g2}, ${b2})`;
  const glowAlpha = Math.max(0.1, data.glowIntensity / 100);
  const qrValue =
    data.qrMode === 'customUrl' && data.customQrUrl.trim()
      ? data.customQrUrl.trim()
      : encodeIntroCardToUrl(data);

  const isDark = theme.isDark;

  const frontSurfaceStyle: React.CSSProperties = isDark
    ? {
        backgroundColor: '#09090b',
        backgroundImage: theme.animatedBg
          ? undefined
          : `radial-gradient(circle at 15% 20%, rgba(${r1}, ${g1}, ${b1}, ${
              glowAlpha * 0.35
            }), transparent 52%), radial-gradient(circle at 88% 82%, rgba(${r2}, ${g2}, ${b2}, ${
              glowAlpha * 0.32
            }), transparent 52%)`,
      }
    : {
        backgroundColor: data.styleId === 'warmPaper' ? '#FAF6EE' : '#FFFFFF',
      };

  const backSurfaceStyle: React.CSSProperties = isDark
    ? {
        backgroundColor: '#0c0c10',
        backgroundImage: `radial-gradient(circle at 85% 15%, rgba(${r1}, ${g1}, ${b1}, ${
          glowAlpha * 0.22
        }), transparent 48%), radial-gradient(circle at 12% 88%, rgba(${r2}, ${g2}, ${b2}, ${
          glowAlpha * 0.2
        }), transparent 48%)`,
      }
    : {
        backgroundColor: data.styleId === 'warmPaper' ? '#F5EFE4' : '#FAFAFA',
      };

  const outerGlowShadow = isDark
    ? `0 25px 70px -15px rgba(${r1}, ${g1}, ${b1}, ${glowAlpha * 0.55}), 0 0 35px -10px rgba(${r2}, ${g2}, ${b2}, ${glowAlpha * 0.45})`
    : '0 28px 65px -15px rgba(0,0,0,0.45)';

  // Avatar rendering helper
  const renderAvatar = (sizeClass = 'w-full max-w-[155px]') => {
    const frameClass =
      data.photoFrame === 'polaroid'
        ? `aspect-[4/4.6] ${sizeClass} rounded-md bg-white p-2 pb-6 text-stone-800 shadow-lg`
        : data.photoFrame === 'circle'
          ? `aspect-square ${sizeClass} rounded-full`
          : data.photoFrame === 'hexagon'
            ? `aspect-square ${sizeClass} rounded-3xl rotate-2`
            : `aspect-square ${sizeClass} rounded-2xl`;

    return (
      <div
        style={{
          boxShadow: isDark ? `0 0 24px rgba(${r1}, ${g1}, ${b1}, ${glowAlpha * 0.5})` : undefined,
          borderColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.55)` : 'rgba(0,0,0,0.1)',
        }}
        className={`relative overflow-hidden border-2 transition-all ${frameClass}`}
      >
        {data.customPhotoUrl ? (
          <img
            src={data.customPhotoUrl}
            alt={data.displayName}
            className={`h-full w-full object-cover ${
              data.photoFrame === 'polaroid' ? 'rounded-xs' : ''
            }`}
          />
        ) : (
          <div
            style={{
              background: isDark
                ? `linear-gradient(135deg, rgba(${r1}, ${g1}, ${b1}, 0.28), rgba(${r2}, ${g2}, ${b2}, 0.28))`
                : 'linear-gradient(135deg, rgba(251,191,36,0.25), rgba(56,189,248,0.25))',
            }}
            className="flex h-full w-full items-center justify-center text-5xl sm:text-6xl"
          >
            {data.avatarEmoji}
          </div>
        )}

        {data.photoFrame === 'polaroid' && (
          <p className="font-handwriting absolute inset-x-0 bottom-1 text-center text-xs font-bold text-stone-600">
            {data.location || 'Thailand'}
          </p>
        )}
      </div>
    );
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="postcard-canvas-root perspective-1400 mx-auto w-full max-w-[610px] select-none"
    >
      <motion.div
        style={{
          rotateX: tiltRotateX,
          rotateY: tiltRotateY,
        }}
        className="preserve-3d relative aspect-[3/2] w-full"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{
            type: 'spring',
            stiffness: 170,
            damping: 22,
            mass: 0.9,
          }}
          style={{ boxShadow: outerGlowShadow }}
          className="preserve-3d relative h-full w-full rounded-2xl"
        >
          {/* ==================== FRONT OF CARD ==================== */}
          <div
            ref={frontRef}
            className={`backface-hidden absolute inset-0 overflow-hidden rounded-2xl ${
              data.enableRgbBorder ? 'animate-rgb-border p-[2.5px]' : 'p-0'
            }`}
          >
            <div
              style={frontSurfaceStyle}
              className={`postcard-card-content relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[14px] p-3 sm:p-6 ${
                theme.animatedBg ? 'animate-rgb-aurora' : ''
              } ${isDark ? 'text-white' : 'text-stone-900'}`}
            >
              {/* Pattern Overlay */}
              <div className={`pointer-events-none absolute inset-0 ${theme.patternClass}`} />

              <div ref={cardBoundaryRef} className="relative z-10 flex h-full w-full flex-col justify-between">
                {/* Top Header */}
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      borderColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.5)` : undefined,
                      backgroundColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.14)` : 'rgba(0,0,0,0.06)',
                      color: isDark ? rgb1 : undefined,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider uppercase"
                  >
                    <Sparkles className="h-3 w-3" />
                    HELLO, I&apos;M
                  </span>

                  <span
                    style={{ color: isDark ? `rgba(${r2}, ${g2}, ${b2}, 0.9)` : undefined }}
                    className="font-mono-code text-[10px] font-bold opacity-80"
                  >
                    RGB({r1},{g1},{b1})
                  </span>
                </div>

                {/* -------- LAYOUT 1: CLASSIC SPLIT -------- */}
                {data.layout === 'classic' && (
                  <div className="my-auto grid grid-cols-12 items-center gap-4 sm:gap-6">
                    <div className="col-span-5 flex justify-center">
                      {renderAvatar('w-full max-w-[155px]')}
                    </div>

                    <div className="col-span-7 space-y-2">
                      <h2
                        style={
                          isDark
                            ? {
                                backgroundImage: `linear-gradient(90deg, #ffffff, ${rgb1})`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                              }
                            : undefined
                        }
                        className="font-serif-display text-2xl leading-tight font-bold sm:text-4xl"
                      >
                        {data.displayName || 'Your Name'}
                      </h2>
                      <p
                        style={{ color: isDark ? rgb2 : undefined }}
                        className="text-xs font-semibold sm:text-sm opacity-90"
                      >
                        {data.roleTitle || 'Creator / Developer'}
                      </p>
                      <p className="text-xs leading-relaxed opacity-80 sm:text-sm">
                        “{data.tagline}”
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {data.skills.slice(0, 4).map((skill, idx) => (
                          <span
                            key={idx}
                            style={{
                              borderColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.4)` : 'rgba(0,0,0,0.15)',
                              backgroundColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.12)` : 'rgba(0,0,0,0.05)',
                            }}
                            className="rounded-lg border px-2 py-0.5 text-[10px] font-semibold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* -------- LAYOUT 2: CENTER HERO -------- */}
                {data.layout === 'centerHero' && (
                  <div className="my-auto flex flex-col items-center text-center">
                    {renderAvatar('w-24 sm:w-28')}
                    <h2
                      style={
                        isDark
                          ? {
                              backgroundImage: `linear-gradient(90deg, ${rgb1}, #ffffff, ${rgb2})`,
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                            }
                          : undefined
                      }
                      className="font-serif-display mt-2.5 text-2xl font-bold sm:text-3xl"
                    >
                      {data.displayName}
                    </h2>
                    <p className="text-xs font-semibold opacity-80">{data.roleTitle}</p>
                    <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                      {data.skills.slice(0, 4).map((skill, idx) => (
                        <span
                          key={idx}
                          style={{
                            borderColor: isDark ? `rgba(${r2}, ${g2}, ${b2}, 0.45)` : 'rgba(0,0,0,0.15)',
                            backgroundColor: isDark ? `rgba(${r2}, ${g2}, ${b2}, 0.14)` : 'rgba(0,0,0,0.05)',
                          }}
                          className="rounded-full border px-2.5 py-0.5 text-[10px] font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* -------- LAYOUT 3: BENTO GRID -------- */}
                {data.layout === 'bento' && (
                  <div className="my-auto grid grid-cols-12 gap-2.5">
                    <div
                      style={{
                        borderColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.3)` : 'rgba(0,0,0,0.1)',
                      }}
                      className="col-span-4 flex flex-col items-center justify-center rounded-2xl border bg-white/5 p-2.5 backdrop-blur-sm"
                    >
                      {renderAvatar('w-20 sm:w-24')}
                    </div>

                    <div className="col-span-8 flex flex-col justify-between gap-2">
                      <div
                        style={{
                          borderColor: isDark ? `rgba(${r2}, ${g2}, ${b2}, 0.3)` : 'rgba(0,0,0,0.1)',
                        }}
                        className="rounded-2xl border bg-white/5 p-3 backdrop-blur-sm"
                      >
                        <h2 className="font-serif-display text-xl font-bold sm:text-2xl">
                          {data.displayName}
                        </h2>
                        <p style={{ color: isDark ? rgb1 : undefined }} className="text-xs font-semibold">
                          {data.roleTitle}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-xl border border-current/10 bg-white/5 p-2.5">
                          <p className="font-mono-code text-[9px] opacity-60">SKILLS</p>
                          <p className="mt-0.5 truncate text-xs font-semibold">
                            {data.skills.slice(0, 3).join(' • ')}
                          </p>
                        </div>
                        <div className="rounded-xl border border-current/10 bg-white/5 p-2.5">
                          <p className="font-mono-code text-[9px] opacity-60">VIBE</p>
                          <p className="mt-0.5 truncate text-xs font-semibold">
                            {data.favorites[0] || 'Creative'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* -------- LAYOUT 4: CREATOR ID PASS -------- */}
                {data.layout === 'idBadge' && (
                  <div
                    style={{
                      borderColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.45)` : 'rgba(0,0,0,0.15)',
                    }}
                    className="my-auto flex items-center gap-4 rounded-2xl border bg-white/5 p-3.5 sm:p-4 backdrop-blur-md"
                  >
                    <div className="w-24 shrink-0 sm:w-28">{renderAvatar('w-full')}</div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          style={{ backgroundColor: rgb1, color: '#09090b' }}
                          className="rounded px-1.5 py-0.5 font-mono-code text-[9px] font-black uppercase"
                        >
                          MEMBER PASS
                        </span>
                        <span className="font-mono-code text-[10px] opacity-65">{data.location}</span>
                      </div>
                      <h2 className="truncate text-xl font-bold sm:text-2xl">{data.displayName}</h2>
                      <p className="truncate text-xs opacity-80">{data.roleTitle}</p>
                      <p className="line-clamp-1 text-[11px] opacity-70">{data.tagline}</p>
                    </div>
                  </div>
                )}

                {/* Bottom Bar */}
                <div className="flex items-center justify-between border-t border-current/10 pt-2 text-[11px]">
                  <span className="truncate font-medium opacity-85">{data.personalityStyle}</span>
                  <span
                    style={{ color: isDark ? rgb1 : undefined }}
                    className="font-mono-code shrink-0 text-[10px] font-bold"
                  >
                    FLIP →
                  </span>
                </div>

                {/* Draggable Stickers */}
                {data.stickers.map((sticker) => (
                  <motion.div
                    key={sticker.id}
                    drag={isEditable}
                    dragConstraints={cardBoundaryRef}
                    dragElastic={0.12}
                    dragMomentum={false}
                    initial={{
                      x: sticker.x,
                      y: sticker.y,
                      scale: sticker.scale,
                      rotate: sticker.rotate,
                    }}
                    onDragEnd={(_, info) => {
                      onUpdateSticker?.(sticker.id, {
                        x: sticker.x + info.offset.x,
                        y: sticker.y + info.offset.y,
                      });
                    }}
                    whileHover={isEditable ? { scale: sticker.scale * 1.15 } : undefined}
                    whileDrag={{ scale: sticker.scale * 1.25, zIndex: 40 }}
                    onDoubleClick={() => isEditable && onRemoveSticker?.(sticker.id)}
                    title={isEditable ? 'ลากเพื่อย้าย • ดับเบิลคลิกเพื่อลบ' : undefined}
                    className={`absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-3xl sm:text-4xl drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] ${
                      isEditable ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
                  >
                    {sticker.emoji}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* ==================== BACK OF CARD ==================== */}
          <div
            ref={backRef}
            className={`backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-2xl ${
              data.enableRgbBorder ? 'animate-rgb-border p-[2.5px]' : 'p-0'
            }`}
          >
            <div
              style={backSurfaceStyle}
              className={`postcard-card-content relative h-full w-full overflow-hidden rounded-[14px] p-2.5 sm:p-6 ${
                isDark ? 'text-neutral-100' : 'text-stone-800'
              }`}
            >
              <div className={`pointer-events-none absolute inset-0 ${theme.patternClass}`} />

              <div className="relative z-10 grid h-full grid-cols-12 gap-3 sm:gap-5">
                {/* Left Column */}
                <div className="col-span-7 flex flex-col justify-between border-r border-dashed border-current/20 pr-3 sm:pr-4">
                  <div>
                    <p
                      style={{ color: isDark ? rgb1 : undefined }}
                      className="font-mono-code text-[10px] font-bold tracking-wider uppercase opacity-80"
                    >
                      ABOUT ME
                    </p>
                    <p className="font-handwriting mt-1.5 text-base leading-snug sm:text-xl">
                      {data.bio}
                    </p>
                  </div>

                  <div className="my-auto pt-2">
                    <p
                      style={{ color: isDark ? rgb2 : undefined }}
                      className="font-mono-code text-[10px] font-bold tracking-wider uppercase opacity-80"
                    >
                      THINGS I LOVE
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {data.favorites.map((fav, i) => (
                        <span
                          key={i}
                          style={{
                            borderColor: isDark ? `rgba(${r2}, ${g2}, ${b2}, 0.35)` : 'rgba(0,0,0,0.15)',
                            backgroundColor: isDark ? `rgba(${r2}, ${g2}, ${b2}, 0.1)` : 'rgba(0,0,0,0.04)',
                          }}
                          className="rounded-md border px-2 py-0.5 text-[10px] font-medium sm:text-xs"
                        >
                          {fav}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-current/15 pt-2">
                    <p className="font-mono-code truncate text-[10px] font-semibold opacity-75">
                      {data.contactHandle}
                    </p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="col-span-5 flex flex-col justify-between pl-1">
                  <div className="relative flex justify-end">
                    <div
                      className={`relative flex h-16 w-14 flex-col items-center justify-between rounded-sm border-2 border-dotted border-white/80 bg-gradient-to-br ${badge.bg} p-1.5 text-white shadow-md sm:h-18 sm:w-15`}
                    >
                      <span className="text-[7px] font-bold tracking-tighter opacity-90">
                        {badge.label}
                      </span>
                      <span className="text-xl sm:text-2xl">{badge.emoji}</span>
                      <span className="font-mono-code text-[7px] font-bold">{badge.code}</span>
                    </div>

                    {data.isStamped && (
                      <motion.div
                        initial={{ scale: 1.8, opacity: 0, rotate: -25 }}
                        animate={{ scale: 1, opacity: 0.9, rotate: -14 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        style={{
                          borderColor: isDark ? rgb1 : '#e11d48',
                          color: isDark ? rgb1 : '#e11d48',
                        }}
                        className="pointer-events-none absolute top-3 right-9 flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 text-center text-[7px] font-bold leading-tight sm:top-3.5 sm:right-10 sm:h-15 sm:w-15"
                      >
                        <span>VERIFIED</span>
                        <span className="my-0.5 border-y border-current px-1 text-[6px]">
                          RGB STUDIO
                        </span>
                        <span>2026</span>
                      </motion.div>
                    )}
                  </div>

                  {isEditable && (
                    <button
                      type="button"
                      onClick={onToggleStamp}
                      className="my-1 inline-flex items-center justify-center gap-1 rounded-lg border border-current/20 bg-current/5 px-2 py-1 text-[10px] font-semibold transition hover:bg-current/10 active:scale-95"
                    >
                      <Stamp className="h-3 w-3" />
                      {data.isStamped ? 'ลบตราประทับ' : 'ปั๊มตรารับรอง'}
                    </button>
                  )}

                  {data.showQrCode && (
                    <div className="mx-auto rounded-md bg-white p-1 shadow-md">
                      <QRCodeSVG
                        value={qrValue}
                        size={48}
                        level="M"
                        marginSize={1}
                        fgColor="#18181b"
                        bgColor="#ffffff"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5 pb-0.5">
                    <p
                      style={{ color: isDark ? rgb1 : undefined }}
                      className="font-mono-code text-[9px] font-bold tracking-wider uppercase opacity-80"
                    >
                      WHAT I&apos;M GOOD AT
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {data.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          style={{
                            borderColor: isDark ? `rgba(${r1}, ${g1}, ${b1}, 0.4)` : 'rgba(0,0,0,0.2)',
                          }}
                          className="rounded border px-1.5 py-0.5 text-[10px] font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 pt-1 text-[10px] opacity-70">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{data.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
