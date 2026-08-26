import React, { useState } from 'react';
import {
  Layers,
  Sparkles,
  Calendar,
  ArrowRight,
  CheckCircle,
  Loader2,
  Palette,
  Eye,
} from 'lucide-react';
import { AESTHETIC_THEMES, CONTENT_TYPE_OPTIONS } from '../data/themes';
import { BatchDayPlan, XiaohongshuPost, AestheticThemeId } from '../types';

interface BatchGeneratorProps {
  onLoadPostToStudio: (post: XiaohongshuPost) => void;
}

export const BatchGenerator: React.FC<BatchGeneratorProps> = ({ onLoadPostToStudio }) => {
  const [niche, setNiche] = useState('20-30岁青年品质生活与极简成长');
  const [daysCount, setDaysCount] = useState(5);
  const [isPlanning, setIsPlanning] = useState(false);
  const [planResult, setPlanResult] = useState<{
    nicheOverview?: string;
    aestheticStrategy?: string;
    days: BatchDayPlan[];
  } | null>(null);

  const [generatingDay, setGeneratingDay] = useState<number | null>(null);

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche.trim()) return;

    try {
      setIsPlanning(true);
      const res = await fetch('/api/generate-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche, daysCount }),
      });
      const data = await res.json();
      if (data.days) {
        setPlanResult({
          nicheOverview: data.nicheOverview,
          aestheticStrategy: data.aestheticStrategy,
          days: data.days.map((d: any) => ({
            ...d,
            status: 'idle',
          })),
        });
      }
    } catch (err) {
      console.error('Failed to create batch plan', err);
    } finally {
      setIsPlanning(false);
    }
  };

  const handleGenerateDayPost = async (dayItem: BatchDayPlan) => {
    try {
      setGeneratingDay(dayItem.day);
      const res = await fetch('/api/generate-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: dayItem.topic,
          themeId: dayItem.themeId,
          contentType: dayItem.contentType,
          slideCount: 5,
        }),
      });
      const post: XiaohongshuPost = await res.json();

      // Update plan list status
      if (planResult) {
        setPlanResult({
          ...planResult,
          days: planResult.days.map((d) =>
            d.day === dayItem.day ? { ...d, generatedPost: post, status: 'completed' } : d
          ),
        });
      }

      onLoadPostToStudio(post);
    } catch (err) {
      console.error('Failed to generate day post', err);
    } finally {
      setGeneratingDay(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-7">
      {/* HEADER HERO */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>爆款内容周规划 · 视觉矩阵引擎</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif-sc text-stone-100 leading-tight">
            一键规划高审美多角度小红书周更排期
          </h2>

          <p className="text-sm text-stone-400 font-sans-sc leading-relaxed">
            告别单点内容枯竭。系统将自动分配【干货指南、好物测评、避坑思考、极简清单、情绪共鸣】等不同形态，并为每一篇智能匹配最契合的美学配色。
          </p>

          {/* Form */}
          <form onSubmit={handleCreatePlan} className="pt-2 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="输入你的垂直赛道，如：审美穿搭、独居生活、自由职业者工具、深度阅读..."
              className="flex-1 bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-rose-500"
            />

            <select
              value={daysCount}
              onChange={(e) => setDaysCount(Number(e.target.value))}
              className="bg-stone-950 border border-stone-700 rounded-xl px-3 py-3 text-xs sm:text-sm text-stone-200 focus:outline-none focus:border-rose-500"
            >
              <option value={5}>5 天规划矩阵</option>
              <option value={7}>7 天全周矩阵</option>
            </select>

            <button
              type="submit"
              disabled={isPlanning || !niche.trim()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-rose-600/25 transition-all shrink-0"
            >
              {isPlanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>正在构思美学排期...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>生成全套选题矩阵</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* MATRIX RESULTS */}
      {planResult && (
        <div className="space-y-4">
          {planResult.aestheticStrategy && (
            <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 text-xs sm:text-sm text-stone-300 leading-relaxed font-sans-sc flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-100 font-bold block mb-1">
                  美学账号视觉与内容策略定位：
                </strong>
                {planResult.aestheticStrategy}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {planResult.days.map((item) => {
              const theme = AESTHETIC_THEMES[item.themeId] || AESTHETIC_THEMES.old_money;
              const isCurrentGenerating = generatingDay === item.day;
              const isDone = item.status === 'completed' && item.generatedPost;

              return (
                <div
                  key={item.day}
                  className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4 relative overflow-hidden group hover:border-stone-700 transition-all"
                >
                  <div className="space-y-3">
                    {/* Top Day Badge & Theme */}
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-stone-800 border border-stone-700 text-xs font-mono-code text-stone-300">
                        DAY {item.day}
                      </span>

                      <div className="flex items-center gap-1.5 text-xs text-stone-400">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: theme.primaryAccent }}
                        />
                        <span>{theme.nameCn}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <div>
                      <h4 className="text-base font-bold text-stone-100 font-serif-sc leading-snug line-clamp-2">
                        {item.coverTitle || item.topic}
                      </h4>
                      <p className="text-xs text-stone-400 mt-1 font-sans-sc line-clamp-2">
                        💡 切入角度: {item.angle}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
                    {isDone ? (
                      <button
                        onClick={() => onLoadPostToStudio(item.generatedPost!)}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-950/60 border border-emerald-600/40 text-emerald-300 hover:bg-emerald-900/60 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>已生成 · 点击在工坊查看</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleGenerateDayPost(item)}
                        disabled={isCurrentGenerating}
                        className="w-full py-2 px-3 rounded-xl bg-stone-800 hover:bg-rose-600 hover:text-white text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                      >
                        {isCurrentGenerating ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-400" />
                            <span>生成第 {item.day} 篇图文...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-rose-400 group-hover:text-white" />
                            <span>一键生成并排版这篇</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
