import React, { useState } from 'react';
import {
  BookOpen,
  Copy,
  Check,
  Sparkles,
  AlertOctagon,
  Eye,
  Layers,
  Flame,
  Lightbulb,
  ShieldAlert,
} from 'lucide-react';
import { AESTHETIC_SLOP_ANALYSIS, MASTER_PROMPT_FORMULAS } from '../data/aestheticPromptGuide';
import { PromptFormula } from '../types';

export const PromptMasterclass: React.FC = () => {
  const [selectedFormula, setSelectedFormula] = useState<PromptFormula>(MASTER_PROMPT_FORMULAS[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* 1. HERO BANNER */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>小红书美学提示词方法论 · Anti-Slop Academy</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif-sc text-stone-100 leading-tight">
            为什么标准 GPT 总是生成套路化水文？如何调教出顶级美感？
          </h2>

          <p className="text-sm text-stone-400 font-sans-sc leading-relaxed">
            标准 GPT 之所以输出“营销味浓、空洞浮夸”的劣质内容，是因为它默认抓取了公网泛滥的廉价模版。要让 AI 输出高级审美，核心在于【三大美学支柱】与【硬性负向约束】。
          </p>
        </div>
      </div>

      {/* 2. ROOT CAUSE ANALYSIS (4 CORE SINS) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-rose-500" />
          <h3 className="text-lg font-bold font-serif-sc text-stone-100">
            标准 GPT 模板化的 4 大病根与美学解法
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AESTHETIC_SLOP_ANALYSIS.whyGptFails.map((item, idx) => (
            <div
              key={idx}
              className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-500/10 text-rose-400 font-mono-code font-bold text-xs flex items-center justify-center">
                  0{idx + 1}
                </span>
                <h4 className="text-sm font-bold text-stone-100 font-serif-sc">
                  {item.title}
                </h4>
              </div>

              <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-900/30 text-xs text-rose-200/90 leading-relaxed">
                <strong className="block text-rose-400 mb-0.5">✕ 病根诊断：</strong>
                {item.problem}
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/30 text-xs text-emerald-200/90 leading-relaxed">
                <strong className="block text-emerald-400 mb-0.5">✓ 美学破局：</strong>
                {item.solution}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. BANNED CLICHES BLACKLIST */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <h4 className="text-sm font-bold text-stone-100 font-serif-sc">
              高美感账号的【绝对禁用词黑名单】
            </h4>
          </div>
          <span className="text-xs text-stone-500">在给任何 AI 的提示词中必须强制加入负向约束</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {AESTHETIC_SLOP_ANALYSIS.bannedWords.map((word, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg bg-rose-950/30 border border-rose-800/40 text-rose-300 text-xs font-mono-code flex items-center gap-1"
            >
              <span className="text-rose-500">✕</span>
              <span>{word}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 4. MASTER PROMPT TEMPLATE LAB */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold font-serif-sc text-stone-100">
              可以直接复制给 ChatGPT / Claude / Gemini 的美学大师提示词
            </h3>
          </div>
        </div>

        {/* Formula tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {MASTER_PROMPT_FORMULAS.map((formula) => {
            const isSelected = selectedFormula.id === formula.id;
            return (
              <button
                key={formula.id}
                onClick={() => setSelectedFormula(formula)}
                className={`p-3 rounded-xl text-left border transition-all ${
                  isSelected
                    ? 'border-amber-500 bg-stone-800 text-stone-100 ring-2 ring-amber-500/20'
                    : 'border-stone-800 bg-stone-900/60 text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
                }`}
              >
                <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-stone-950 border border-stone-800 text-amber-300 block w-fit mb-1.5">
                  {formula.category}
                </span>
                <p className="text-xs font-bold font-serif-sc leading-snug line-clamp-2">
                  {formula.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Formula Detailed Viewer */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold">
                  {selectedFormula.category}
                </span>
                <h4 className="text-base font-bold text-stone-100 font-serif-sc">
                  {selectedFormula.title}
                </h4>
              </div>
              <p className="text-xs text-stone-400 font-sans-sc">{selectedFormula.tagline}</p>
            </div>

            <button
              onClick={() =>
                handleCopyPrompt(selectedFormula.id, selectedFormula.fullPromptTemplate)
              }
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 transition-all shrink-0"
            >
              {copiedId === selectedFormula.id ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>已复制完整提示词！</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>一键复制此 Prompt 模板</span>
                </>
              )}
            </button>
          </div>

          {/* Before & After comparison preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/30 space-y-2">
              <span className="text-xs font-bold text-rose-400 block">✕ 普通 GPT 生成的套路文案：</span>
              <p className="text-xs text-stone-300 leading-relaxed font-sans-sc italic">
                {selectedFormula.exampleOutputPreview.badExample}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/30 space-y-2">
              <span className="text-xs font-bold text-emerald-400 block">✓ 高美感 Prompt 输出的质感：</span>
              <p className="text-xs text-stone-200 leading-relaxed font-serif-sc whitespace-pre-line">
                {selectedFormula.exampleOutputPreview.aestheticExample}
              </p>
            </div>
          </div>

          {/* Full Prompt Template Code Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span className="font-semibold text-stone-300">完整系统提示词 (可以直接发给任意大模型):</span>
              <span className="font-mono-code">Markdown / Text</span>
            </div>

            <pre className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-stone-300 text-xs font-mono-code whitespace-pre-wrap leading-relaxed overflow-x-auto">
              {selectedFormula.fullPromptTemplate}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
