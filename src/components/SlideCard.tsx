import React, { useRef, useState } from 'react';
import { Download, Edit3, Check, RefreshCw, Quote, ArrowRight, CheckCircle2, Bookmark, Sparkles, Image as ImageIcon } from 'lucide-react';
import { toPng } from 'html-to-image';
import { Slide, AestheticTheme } from '../types';

interface SlideCardProps {
  slide: Slide;
  theme: AestheticTheme;
  index: number;
  totalSlides: number;
  authorName?: string;
  onUpdateSlide?: (updated: Slide) => void;
  onRemixSlide?: (slide: Slide) => void;
  isExportingAll?: boolean;
}

export const SlideCard: React.FC<SlideCardProps> = ({
  slide,
  theme,
  index,
  totalSlides,
  authorName = '美学生活笔记',
  onUpdateSlide,
  onRemixSlide,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Local edit states
  const [titleText, setTitleText] = useState(slide.title);
  const [subtitleText, setSubtitleText] = useState(slide.subtitle || '');
  const [badgeText, setBadgeText] = useState(slide.badge || '');
  const [quoteText, setQuoteText] = useState(slide.quoteText || '');
  const [takeawayText, setTakeawayText] = useState(slide.takeaway || '');

  const handleSaveEdit = () => {
    if (onUpdateSlide) {
      onUpdateSlide({
        ...slide,
        title: titleText,
        subtitle: subtitleText,
        badge: badgeText,
        quoteText: quoteText,
        takeaway: takeawayText,
      });
    }
    setIsEditing(false);
  };

  const handleDownloadSingle = async () => {
    if (!cardRef.current) return;
    try {
      setIsDownloading(true);
      const dataUrl = await toPng(cardRef.current, {
        quality: 0.98,
        pixelRatio: 2, // High resolution for crisp RED feed display
      });
      const link = document.createElement('a');
      link.download = `red_slide_${index + 1}_${slide.type}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download card image', err);
    } finally {
      setIsDownloading(false);
    }
  };

  // Format index string (e.g. "01 / 05")
  const indexStr = `${String(index + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;

  return (
    <div className="flex flex-col items-center group relative">
      {/* 3:4 Aspect Ratio Xiaohongshu Card Container */}
      <div
        ref={cardRef}
        id={`card-slide-${index}`}
        className={`w-full max-w-[340px] sm:max-w-[360px] aspect-[3/4] rounded-2xl relative overflow-hidden flex flex-col justify-between p-6 sm:p-7 select-none transition-all duration-300 ${theme.cardBg} ${theme.borderStyle} ${theme.shadowStyle} ${theme.fontClass}`}
        style={{
          color: theme.textColor.replace('text-', ''),
          background: theme.bgGradient ? undefined : undefined,
        }}
      >
        {/* Background Paper Texture / Noise Overlay (if enabled) */}
        {theme.paperTexture && (
          <div
            className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
            style={{
              backgroundImage: `radial-gradient(${theme.primaryAccent}15 1px, transparent 0)`,
              backgroundSize: '16px 16px',
            }}
          />
        )}

        {/* TOP BAR: Badge / Category Pill & Slide Index */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b pb-3 border-current/10">
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide shadow-xs ${theme.badgeBg}`}
            >
              {badgeText || slide.badge || (index === 0 ? '美学提案' : `P0${index + 1}`)}
            </span>
            <span className="text-[10px] tracking-wider uppercase opacity-60 font-mono-code">
              Aesthetic Note
            </span>
          </div>

          <div className="text-[11px] font-mono-code font-semibold opacity-70 tracking-widest bg-current/5 px-2 py-0.5 rounded-md">
            {indexStr}
          </div>
        </div>

        {/* MIDDLE CONTENT: Type-Specific Layout */}
        <div className="relative z-10 my-auto py-2 flex flex-col justify-center flex-1">
          {/* COVER SLIDE */}
          {slide.type === 'cover' && (
            <div className="flex flex-col justify-center space-y-4 text-center my-auto">
              <div className="w-8 h-1 mx-auto rounded-full" style={{ backgroundColor: theme.primaryAccent }} />
              
              {isEditing ? (
                <textarea
                  value={titleText}
                  onChange={(e) => setTitleText(e.target.value)}
                  className="w-full text-xl font-bold bg-white/60 p-2 rounded border text-stone-900 resize-none font-serif-sc"
                  rows={2}
                />
              ) : (
                <h1
                  className="text-2xl sm:text-[26px] font-black tracking-tight leading-[1.3] text-balance"
                  style={{ color: theme.textColor.replace('text-', '') }}
                >
                  {slide.title}
                </h1>
              )}

              {slide.subtitle && (
                <p className="text-xs sm:text-[13px] opacity-80 leading-relaxed font-sans-sc max-w-[280px] mx-auto">
                  {slide.subtitle}
                </p>
              )}

              {/* Aesthetic Cover Accents / Visual Pills */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-1.5">
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-current/5 border border-current/10 opacity-75">
                  ✦ 审美进阶
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-current/5 border border-current/10 opacity-75">
                  ✦ 深度整理
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-current/5 border border-current/10 opacity-75">
                  ✦ 极简留白
                </span>
              </div>
            </div>
          )}

          {/* HOOK / QUOTE SLIDE */}
          {(slide.type === 'hook' || slide.type === 'quote') && (
            <div className="flex flex-col space-y-3 my-auto">
              <div className="flex items-center gap-2">
                <Quote className="w-5 h-5 opacity-40" style={{ color: theme.primaryAccent }} />
                <span className="text-xs uppercase tracking-widest opacity-60 font-semibold">Core Insight</span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold tracking-tight leading-snug">
                {slide.title}
              </h2>

              {slide.quoteText && (
                <div className="p-3.5 rounded-xl bg-current/5 border-l-2 border-current/30 text-xs sm:text-[13px] leading-relaxed italic font-serif-sc opacity-90 my-1">
                  “{slide.quoteText}”
                </div>
              )}

              {slide.bullets && slide.bullets.length > 0 && (
                <div className="space-y-2 pt-1">
                  {slide.bullets.map((b, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs leading-relaxed opacity-85">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: theme.primaryAccent }} />
                      <span>{b.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STRUCTURED POINTS SLIDE */}
          {slide.type === 'points' && (
            <div className="flex flex-col space-y-3.5 my-auto">
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight mb-1">
                  {slide.title}
                </h2>
                {slide.subtitle && (
                  <p className="text-[11px] opacity-70 font-sans-sc">{slide.subtitle}</p>
                )}
              </div>

              <div className="space-y-2.5">
                {(slide.bullets || []).map((bullet, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl transition-all ${
                      bullet.highlight
                        ? 'bg-current/10 border border-current/20 shadow-xs'
                        : 'bg-current/5 border border-current/5'
                    }`}
                  >
                    {bullet.label && (
                      <div className="flex items-center gap-1.5 mb-1">
                        <span
                          className="w-1 h-3.5 rounded-full"
                          style={{ backgroundColor: theme.primaryAccent }}
                        />
                        <span className="text-[11px] font-bold tracking-wide uppercase">
                          {bullet.label}
                        </span>
                      </div>
                    )}
                    <p className="text-xs leading-relaxed opacity-90 font-sans-sc">
                      {bullet.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMPARISON SLIDE */}
          {slide.type === 'comparison' && slide.comparison && (
            <div className="flex flex-col space-y-3 my-auto">
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-center">
                {slide.title}
              </h2>

              <div className="space-y-2.5 pt-1">
                {/* Before box */}
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs">
                  <div className="flex items-center justify-between mb-1 font-semibold text-rose-700 dark:text-rose-300 text-[11px]">
                    <span>✕ {slide.comparison.before.title || '常见误区 / AI模板'}</span>
                  </div>
                  <p className="opacity-90 leading-relaxed font-sans-sc">{slide.comparison.before.text}</p>
                </div>

                {/* After box */}
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
                  <div className="flex items-center justify-between mb-1 font-semibold text-emerald-700 dark:text-emerald-300 text-[11px]">
                    <span>✓ {slide.comparison.after.title || '高美感解法 / 极简质感'}</span>
                  </div>
                  <p className="opacity-90 leading-relaxed font-sans-sc">{slide.comparison.after.text}</p>
                </div>
              </div>
            </div>
          )}

          {/* STEPS SLIDE */}
          {slide.type === 'steps' && (
            <div className="flex flex-col space-y-3 my-auto">
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                {slide.title}
              </h2>

              <div className="space-y-2 pt-1">
                {(slide.steps || [
                  { stepNumber: 1, title: '视觉留白', desc: '单页文字不超过核心三条' },
                  { stepNumber: 2, title: '克制用色', desc: '全图不超过 2 种主辅色' },
                  { stepNumber: 3, title: '智性语感', desc: '以平实叙事取代夸张套话' },
                ]).map((st, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-current/5">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5"
                      style={{ backgroundColor: theme.primaryAccent }}
                    >
                      {st.stepNumber || i + 1}
                    </div>
                    <div className="text-xs">
                      <div className="font-bold tracking-tight mb-0.5">{st.title}</div>
                      <div className="opacity-80 leading-relaxed font-sans-sc text-[11px]">{st.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CHECKLIST SLIDE */}
          {slide.type === 'checklist' && (
            <div className="flex flex-col space-y-3 my-auto">
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                {slide.title}
              </h2>

              <div className="space-y-2 pt-1">
                {(slide.checklist || (slide.bullets || []).map(b => ({ item: b.text, checked: true }))).map((c, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-2 rounded-lg bg-current/5 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="opacity-90 leading-relaxed font-sans-sc">{c.item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUMMARY / CTA SLIDE */}
          {slide.type === 'summary' && (
            <div className="flex flex-col space-y-3.5 text-center my-auto">
              <div className="w-10 h-10 mx-auto rounded-full bg-current/10 flex items-center justify-center">
                <Bookmark className="w-5 h-5" style={{ color: theme.primaryAccent }} />
              </div>

              <h2 className="text-lg font-bold tracking-tight">
                {slide.title}
              </h2>

              {slide.takeaway && (
                <div className="p-3.5 rounded-xl bg-current/5 border border-current/10 text-xs sm:text-[13px] leading-relaxed font-serif-sc opacity-95">
                  “{slide.takeaway}”
                </div>
              )}

              <div className="pt-2 flex flex-col items-center gap-1 opacity-75 text-[11px]">
                <div className="flex items-center gap-1 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>点赞收藏 · 随时回看</span>
                </div>
                <span className="text-[10px] opacity-60">愿文字给你的生活留出呼吸的缝隙</span>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM FOOTER: Author Watermark & Subtle Aesthetics */}
        <div className="relative z-10 pt-3 border-t border-current/10 flex items-center justify-between text-[10px] opacity-60">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
            <span>@{authorName}</span>
          </div>

          <div className="tracking-wider uppercase font-mono-code text-[9px]">
            Red Aesthetic Studio
          </div>
        </div>
      </div>

      {/* CARD ACTION BUTTONS (Below Card) */}
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={handleDownloadSingle}
          disabled={isDownloading}
          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs transition-colors shadow-xs"
          title="导出单张 3:4 高清 PNG 图片"
        >
          {isDownloading ? (
            <RefreshCw className="w-3 h-3 animate-spin text-rose-400" />
          ) : (
            <Download className="w-3 h-3 text-rose-400" />
          )}
          <span>导出单张</span>
        </button>

        {onRemixSlide && (
          <button
            onClick={() => onRemixSlide(slide)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-300 text-xs transition-colors"
            title="AI 重新排版此页"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>AI微调</span>
          </button>
        )}
      </div>
    </div>
  );
};
