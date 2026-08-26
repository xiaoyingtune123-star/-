import React, { useState } from 'react';
import {
  Wand2,
  Sparkles,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  FileText,
  Loader2,
  Trash2,
} from 'lucide-react';
import { AESTHETIC_THEMES, TONE_OPTIONS } from '../data/themes';
import { XiaohongshuPost, AestheticThemeId, ToneStyleId } from '../types';

interface DraftPolisherProps {
  onLoadPolishedPost: (post: XiaohongshuPost) => void;
}

const SAMPLE_SLOPPY_DRAFT = `家人们谁懂啊！今天必须给大家按头安利一个神仙生活习惯！
就是极简生活！真的绝绝子！
吐血整理了5条建议，看完这篇就够了，不允许你还不知道：
1. 扔掉不穿的衣服，断舍离！
2. 别乱买东西，省钱才是硬道理！
3. 保持家里干净整洁！
4. 每天坚持喝水早睡！
5. 多看书提升自己！
赶紧点赞收藏，闭眼冲吧！🎉🎉✨✨❤️❤️`;

export const DraftPolisher: React.FC<DraftPolisherProps> = ({ onLoadPolishedPost }) => {
  const [roughDraft, setRoughDraft] = useState(SAMPLE_SLOPPY_DRAFT);
  const [tone, setTone] = useState<ToneStyleId>('restrained_sophisticated');
  const [targetTheme, setTargetTheme] = useState<AestheticThemeId>('old_money');
  const [isPolishing, setIsPolishing] = useState(false);
  const [comparisonResult, setComparisonResult] = useState<{
    originalFlaws?: string[];
    aestheticImprovements?: string[];
    post?: XiaohongshuPost;
  } | null>(null);

  const handlePolish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roughDraft.trim()) return;

    try {
      setIsPolishing(true);
      const res = await fetch('/api/polish-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roughDraft,
          tone,
          targetTheme,
        }),
      });

      const data = await res.json();
      const generatedPost: XiaohongshuPost = {
        id: 'post_polished_' + Date.now(),
        topic: '草稿美学重构',
        themeId: targetTheme,
        fontStyle: 'serif',
        selectedTitleIndex: 0,
        titles: data.titles || [{ text: '极简重构', style: '克制美学', hookScore: 90, rationale: '去模板化' }],
        caption: data.caption || '',
        tags: data.tags || [],
        slides: (data.slides || []).map((s: any, i: number) => ({
          ...s,
          id: s.id || `slide_pol_${i + 1}`,
        })),
        aestheticCritique: data.aestheticCritique || {
          aestheticScore: 95,
          toneAnalysis: '剔除了所有廉价网络用语，提升了细节颗粒度。',
          strengths: ['去套话', '视觉分镜结构完整', '金句收尾'],
          visualHierarchyTip: '首图建议采用微暖米灰底色。',
        },
        createdAt: Date.now(),
      };

      setComparisonResult({
        originalFlaws: data.beforeAfterComparison?.originalFlaws || [
          '充斥“绝绝子/家人们/必须冲”等廉价网络热词',
          '建议过于空洞泛化，缺乏生活细节与可执行步骤',
          'Emoji 严重过载，缺乏视觉呼吸感',
        ],
        aestheticImprovements: data.beforeAfterComparison?.aestheticImprovements || [
          '重构为第一人称智性克制口吻，建立信任感',
          '拆解为 5 张 3:4 视觉卡片分镜，满足小红书完播算法',
          '提炼具体数字与具象生活场景（如晨间光影、衣橱留白率）',
        ],
        post: generatedPost,
      });
    } catch (err) {
      console.error('Failed to polish draft', err);
    } finally {
      setIsPolishing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-7">
      {/* HEADER HERO */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold">
            <Wand2 className="w-3.5 h-3.5" />
            <span>AI 味清洗机 · 草稿美学升华</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif-sc text-stone-100 leading-tight">
            粘贴任何普通草稿，一键蜕变为高审美排版
          </h2>

          <p className="text-sm text-stone-400 font-sans-sc leading-relaxed">
            专治“套路感营销腔”与“空洞说教”。AI 将自动剔除廉价词汇，注入微颗粒度生活细节，并重构为 3:4 视觉多图分镜。
          </p>
        </div>
      </div>

      {/* INPUT FORM & SETTINGS */}
      <form onSubmit={handlePolish} className="bg-stone-900 border border-stone-800 rounded-2xl p-5 sm:p-7 shadow-xl space-y-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-stone-200 flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>输入原始文案 / 粗糙草稿 / 标准 GPT 生成的套路文字</span>
            </label>
            <button
              type="button"
              onClick={() => setRoughDraft('')}
              className="text-xs text-stone-500 hover:text-stone-300 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>清空</span>
            </button>
          </div>

          <textarea
            value={roughDraft}
            onChange={(e) => setRoughDraft(e.target.value)}
            rows={7}
            className="w-full bg-stone-950 border border-stone-700/80 rounded-xl p-4 text-stone-200 text-sm leading-relaxed font-sans-sc focus:outline-none focus:border-cyan-500"
            placeholder="粘贴你的草稿..."
          />
        </div>

        {/* Tone & Theme row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-stone-300 block mb-1.5">
              目标重构文风
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as ToneStyleId)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-200 text-xs sm:text-sm focus:outline-none focus:border-cyan-500"
            >
              {TONE_OPTIONS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-stone-300 block mb-1.5">
              目标卡片视觉风格
            </label>
            <select
              value={targetTheme}
              onChange={(e) => setTargetTheme(e.target.value as AestheticThemeId)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-200 text-xs sm:text-sm focus:outline-none focus:border-cyan-500"
            >
              {Object.values(AESTHETIC_THEMES).map((th) => (
                <option key={th.id} value={th.id}>
                  {th.nameCn} ({th.name})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isPolishing || !roughDraft.trim()}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-serif-sc font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/25 transition-all"
        >
          {isPolishing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>正在剔除套话，进行美学升华...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>开始美学重构与视觉分镜</span>
            </>
          )}
        </button>
      </form>

      {/* COMPARISON RESULT */}
      {comparisonResult && (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
          <h3 className="text-lg font-bold font-serif-sc text-stone-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span>重构诊断与升级报告</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Before Flaws */}
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs">
                <AlertTriangle className="w-4 h-4" />
                <span>原草稿存在的美学缺陷：</span>
              </div>
              <ul className="space-y-1.5 text-xs text-stone-300">
                {(comparisonResult.originalFlaws || []).map((flaw, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>{flaw}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After Improvements */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs">
                <CheckCircle className="w-4 h-4" />
                <span>美学升华与排版优化：</span>
              </div>
              <ul className="space-y-1.5 text-xs text-stone-300">
                {(comparisonResult.aestheticImprovements || []).map((imp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {comparisonResult.post && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => onLoadPolishedPost(comparisonResult.post!)}
                className="py-3 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-serif-sc font-bold text-sm flex items-center gap-2 shadow-lg shadow-rose-600/25 transition-all"
              >
                <span>在爆款工坊中查看 3:4 视觉卡片与排版文案</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
