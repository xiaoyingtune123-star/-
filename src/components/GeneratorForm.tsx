import React, { useState } from 'react';
import {
  Sparkles,
  Sliders,
  Palette,
  Layers,
  ChevronDown,
  ChevronUp,
  Flame,
  HelpCircle,
  Wand2,
} from 'lucide-react';
import { AESTHETIC_THEMES, CONTENT_TYPE_OPTIONS, TONE_OPTIONS } from '../data/themes';
import { AestheticThemeId, ContentTypeId, ToneStyleId } from '../types';

interface GeneratorFormProps {
  onGenerate: (params: {
    topic: string;
    themeId: AestheticThemeId;
    contentType: ContentTypeId;
    tone: ToneStyleId;
    targetAudience: string;
    customDetails: string;
    slideCount: number;
  }) => Promise<void>;
  isGenerating: boolean;
  selectedThemeId: AestheticThemeId;
  onSelectTheme: (themeId: AestheticThemeId) => void;
}

const INSPIRATION_CHIPS = [
  '25岁之后开始做减法的极简生活习惯',
  '不用大动干戈的高审美独居出租屋软装',
  '下班后让疲惫瞬间回血的小众松弛感香气',
  '拒绝精神内耗：停止向外证明自己的4个底层认知',
  '高审美知识博主的极简效率工作台指南',
  '静奢老钱风穿搭：5件高质感胶囊单品',
  '独处慢生活：打造一间有电影感的私人角落',
];

export const GeneratorForm: React.FC<GeneratorFormProps> = ({
  onGenerate,
  isGenerating,
  selectedThemeId,
  onSelectTheme,
}) => {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState<ContentTypeId>('practical_guide');
  const [tone, setTone] = useState<ToneStyleId>('restrained_sophisticated');
  const [slideCount, setSlideCount] = useState(5);
  const [targetAudience, setTargetAudience] = useState('追求品质生活与高审美提升的都市青年');
  const [customDetails, setCustomDetails] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onGenerate({
      topic: topic.trim(),
      themeId: selectedThemeId,
      contentType,
      tone,
      targetAudience,
      customDetails,
      slideCount,
    });
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 sm:p-7 shadow-xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* TOPIC INPUT SECTION */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-stone-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rose-400" />
              <span>输入你想创作的主题 / 关键词</span>
            </label>
            <span className="text-[11px] text-stone-400">
              AI 将自动注入美学约束，杜绝廉价套话
            </span>
          </div>

          <div className="relative">
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="例如：25岁开始做减法的极简生活、高段位独居出租屋软装思路、下班后低成本回血清单..."
              rows={2}
              className="w-full bg-stone-950 border border-stone-700/80 rounded-xl px-4 py-3 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-sm sm:text-base resize-none transition-colors"
            />
          </div>

          {/* Quick inspiration chips */}
          <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            <span className="text-stone-500 shrink-0 flex items-center gap-1 text-[11px]">
              <Flame className="w-3 h-3 text-amber-500" />
              灵感参考:
            </span>
            {INSPIRATION_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setTopic(chip)}
                className="shrink-0 px-2.5 py-1 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-300 hover:text-stone-100 border border-stone-700/50 text-[11px] transition-all"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* VISUAL THEME SELECTOR */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-sm font-semibold text-stone-200 flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-amber-400" />
              <span>选择 3:4 视觉美学风格</span>
            </label>
            <span className="text-xs text-amber-400/80 font-mono-code">
              {AESTHETIC_THEMES[selectedThemeId]?.nameCn}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {Object.values(AESTHETIC_THEMES).map((theme) => {
              const isSelected = selectedThemeId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme.id)}
                  className={`p-2.5 rounded-xl text-left border transition-all relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'border-rose-500 ring-2 ring-rose-500/20 bg-stone-800'
                      : 'border-stone-800 hover:border-stone-700 bg-stone-950/60'
                  }`}
                >
                  {/* Theme swatch visual bar */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-stone-200 tracking-tight">
                      {theme.nameCn}
                    </span>
                    <div
                      className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-xs"
                      style={{ backgroundColor: theme.primaryAccent }}
                    />
                  </div>

                  <p className="text-[10px] text-stone-400 line-clamp-1 font-sans-sc">
                    {theme.vibe}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTENT TYPE & TONE ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Content Type */}
          <div>
            <label className="text-xs font-semibold text-stone-300 block mb-1.5">
              内容形态与结构
            </label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value as ContentTypeId)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-200 text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors"
            >
              {CONTENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tone */}
          <div>
            <label className="text-xs font-semibold text-stone-300 block mb-1.5">
              语感与文风基调
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as ToneStyleId)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-200 text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors"
            >
              {TONE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ADVANCED TOGGLE */}
        <div className="border-t border-stone-800/80 pt-3">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-stone-200 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>精细化参数与卡片页数 ({slideCount} 张)</span>
            {showAdvanced ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {showAdvanced && (
            <div className="mt-3.5 space-y-4 p-4 rounded-xl bg-stone-950/70 border border-stone-800/60">
              {/* Slide Count Slider */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-stone-300">3:4 视觉卡片总张数</span>
                  <span className="font-mono-code text-rose-400 font-bold">{slideCount} 张</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={7}
                  step={1}
                  value={slideCount}
                  onChange={(e) => setSlideCount(parseInt(e.target.value))}
                  className="w-full accent-rose-500 h-1.5 bg-stone-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 mt-1 font-mono-code">
                  <span>3张 (精简)</span>
                  <span>5张 (推荐完播)</span>
                  <span>7张 (深度全景)</span>
                </div>
              </div>

              {/* Target Audience */}
              <div>
                <label className="text-xs text-stone-300 block mb-1">目标读者人群画像</label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-1.5 text-xs text-stone-200 focus:outline-none focus:border-rose-500"
                  placeholder="例如：20-30岁独居青年、审美设计师、品质生活倡导者..."
                />
              </div>

              {/* Custom Details */}
              <div>
                <label className="text-xs text-stone-300 block mb-1">
                  补充你的私藏经验 / 必提重点 (选填)
                </label>
                <textarea
                  value={customDetails}
                  onChange={(e) => setCustomDetails(e.target.value)}
                  rows={2}
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-1.5 text-xs text-stone-200 focus:outline-none focus:border-rose-500 resize-none"
                  placeholder="例如：一定要提到色温2700K的灯光、提到一款小众香薰、或者强调不要买大茶几..."
                />
              </div>
            </div>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={isGenerating || !topic.trim()}
          className={`w-full py-3.5 px-6 rounded-xl font-serif-sc font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all duration-300 ${
            isGenerating || !topic.trim()
              ? 'bg-stone-800 text-stone-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white shadow-rose-600/25 hover:shadow-rose-600/40 hover:-translate-y-0.5'
          }`}
        >
          {isGenerating ? (
            <>
              <Wand2 className="w-4 h-4 animate-spin" />
              <span>正在注入美学架构，精细排版中...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>生成高美感小红书图文与 3:4 视觉分镜</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
