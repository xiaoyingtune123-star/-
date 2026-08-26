import React, { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Sparkles,
  Tag,
  Flame,
  ThumbsUp,
  FileText,
  Clock,
  Layers,
  Award,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import { XiaohongshuPost } from '../types';

interface CopyPanelProps {
  post: XiaohongshuPost;
  onSelectTitle: (index: number) => void;
  onUpdateCaption: (newCaption: string) => void;
}

export const CopyPanel: React.FC<CopyPanelProps> = ({
  post,
  onSelectTitle,
  onUpdateCaption,
}) => {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedTags, setCopiedTags] = useState(false);
  const [isExportingAll, setIsExportingAll] = useState(false);
  const [exportProgress, setExportProgress] = useState('');

  const currentTitle = post.titles[post.selectedTitleIndex]?.text || post.titles[0]?.text || '';

  // Copy full formatted text + tags
  const handleCopyFullPost = async () => {
    const fullContent = `${currentTitle}\n\n${post.caption}\n\n${post.tags.join(' ')}`;
    try {
      await navigator.clipboard.writeText(fullContent);
      setCopiedText(true);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
      });
      setTimeout(() => setCopiedText(false), 2500);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  // Copy tags only
  const handleCopyTags = async () => {
    try {
      await navigator.clipboard.writeText(post.tags.join(' '));
      setCopiedTags(true);
      setTimeout(() => setCopiedTags(false), 2000);
    } catch (err) {
      console.error('Failed to copy tags', err);
    }
  };

  // Batch Export All 3:4 Slides as PNG
  const handleExportAllSlides = async () => {
    try {
      setIsExportingAll(true);
      for (let i = 0; i < post.slides.length; i++) {
        setExportProgress(`正在导出第 ${i + 1}/${post.slides.length} 张卡片...`);
        const el = document.getElementById(`card-slide-${i}`);
        if (el) {
          const dataUrl = await toPng(el, {
            quality: 0.98,
            pixelRatio: 2,
          });
          const link = document.createElement('a');
          link.download = `RED_Slide_${i + 1}_${post.slides[i].type}.png`;
          link.href = dataUrl;
          link.click();
          // Small delay between downloads
          await new Promise((r) => setTimeout(r, 400));
        }
      }
      setExportProgress('所有图片导出完成！');
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    } catch (err) {
      console.error('Failed to batch export slides', err);
      setExportProgress('导出失败，请重试');
    } finally {
      setTimeout(() => {
        setIsExportingAll(false);
        setExportProgress('');
      }, 2000);
    }
  };

  // Stats calculation
  const charCount = (currentTitle + post.caption).length;
  const estReadTime = Math.max(1, Math.ceil(charCount / 350));

  return (
    <div className="space-y-6">
      {/* 1. TITLE SELECTION ACCORDION */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-500" />
            <h3 className="text-sm font-bold text-stone-100 font-serif-sc">
              高美感爆款标题方案 (3 选 1)
            </h3>
          </div>
          <span className="text-[11px] text-stone-400">点击切换选用标题</span>
        </div>

        <div className="space-y-2.5">
          {post.titles.map((titleOpt, idx) => {
            const isSelected = post.selectedTitleIndex === idx;
            return (
              <div
                key={idx}
                onClick={() => onSelectTitle(idx)}
                className={`p-3 rounded-xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-rose-950/40 border-rose-600/80 ring-1 ring-rose-500/30'
                    : 'bg-stone-950/60 border-stone-800 hover:border-stone-700 hover:bg-stone-800/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-medium">
                        {titleOpt.style}
                      </span>
                      <span className="text-[10px] font-mono-code text-stone-400">
                        吸睛度: {titleOpt.hookScore}%
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-stone-100 font-serif-sc leading-snug">
                      {titleOpt.text}
                    </p>
                    <p className="text-[11px] text-stone-400 mt-1 font-sans-sc">
                      💡 {titleOpt.rationale}
                    </p>
                  </div>

                  <div className="pt-1">
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                        isSelected
                          ? 'border-rose-500 bg-rose-500 text-white'
                          : 'border-stone-600'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. BODY CAPTION EDITOR & COPY ACTION */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-stone-100 font-serif-sc">
              正文文案与排版 (呼吸感分段)
            </h3>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-stone-400 font-mono-code">
            <span>字数: {charCount}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-stone-500" />
              约 {estReadTime} 分钟阅读
            </span>
          </div>
        </div>

        {/* Caption Textarea */}
        <textarea
          value={post.caption}
          onChange={(e) => onUpdateCaption(e.target.value)}
          rows={10}
          className="w-full bg-stone-950 border border-stone-800 rounded-xl p-4 text-stone-200 text-sm leading-relaxed font-sans-sc focus:outline-none focus:border-rose-500 transition-colors"
          placeholder="编辑正文..."
        />

        {/* Tags cloud */}
        <div className="space-y-2 pt-1 border-t border-stone-800/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-stone-300">
              <Tag className="w-3.5 h-3.5 text-rose-400" />
              <span>精准搜索标签</span>
            </div>
            <button
              onClick={handleCopyTags}
              className="text-[11px] text-stone-400 hover:text-stone-200 transition-colors"
            >
              {copiedTags ? '已复制标签' : '仅复制标签'}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-stone-950 border border-stone-800 text-rose-300 text-xs font-mono-code"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* PRIMARY ACTION BUTTONS: 1-Click Copy & Batch Export */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Copy Full Post */}
          <button
            onClick={handleCopyFullPost}
            className="py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-rose-600/20 transition-all"
          >
            {copiedText ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>已复制全文与标签！</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>一键复制排版文案 + 标签</span>
              </>
            )}
          </button>

          {/* Batch Export All 3:4 Cards */}
          <button
            onClick={handleExportAllSlides}
            disabled={isExportingAll}
            className="py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>
              {isExportingAll ? exportProgress : `打包下载全套 3:4 图片 (${post.slides.length}张)`}
            </span>
          </button>
        </div>
      </div>

      {/* 3. AI AESTHETIC CRITIQUE REPORT */}
      {post.aestheticCritique && (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-stone-100 font-serif-sc">
                AI 美学评分与审稿诊断
              </h3>
            </div>
            <div className="flex items-center gap-1 text-xs font-mono-code px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
              <span>美感指数:</span>
              <strong className="text-sm font-bold">{post.aestheticCritique.aestheticScore}/100</strong>
            </div>
          </div>

          <p className="text-xs text-stone-300 leading-relaxed font-sans-sc">
            {post.aestheticCritique.toneAnalysis}
          </p>

          {post.aestheticCritique.strengths && (
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] text-stone-400 font-semibold block">美感亮点:</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {post.aestheticCritique.strengths.map((str, idx) => (
                  <div
                    key={idx}
                    className="px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-[11px] text-stone-300 flex items-center gap-1.5"
                  >
                    <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{str}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {post.aestheticCritique.visualHierarchyTip && (
            <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 text-xs text-amber-300/90 leading-relaxed flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block mb-0.5">发布建议：</span>
                <span className="text-stone-300">{post.aestheticCritique.visualHierarchyTip}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
