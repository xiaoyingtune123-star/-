import React from 'react';
import { Sparkles, Layers, Wand2, BookOpen, Smartphone, Download, Share2 } from 'lucide-react';

interface NavbarProps {
  activeTab: 'studio' | 'batch' | 'polisher' | 'masterclass';
  setActiveTab: (tab: 'studio' | 'batch' | 'polisher' | 'masterclass') => void;
  onOpenMobilePreview?: () => void;
  hasActivePost?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenMobilePreview,
  hasActivePost,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-stone-900/90 backdrop-blur-md border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-600/20 text-white font-bold text-lg tracking-wider">
            RED
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-sc font-bold text-stone-100 tracking-tight text-base sm:text-lg">
                小红书高美感工坊
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-semibold bg-rose-950/60 text-rose-300 border border-rose-800/50 rounded-full">
                Anti-Slop AI
              </span>
            </div>
            <p className="text-[11px] text-stone-400 font-sans-sc hidden sm:block">
              拒绝模板套话 · 3:4 视觉分镜 · 智性美感图文
            </p>
          </div>
        </div>

        {/* Navigation tabs */}
        <nav className="flex items-center gap-1 sm:gap-2 p-1 bg-stone-950/60 border border-stone-800 rounded-xl">
          <button
            onClick={() => setActiveTab('studio')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'studio'
                ? 'bg-stone-800 text-stone-100 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>爆款工坊</span>
          </button>

          <button
            onClick={() => setActiveTab('batch')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'batch'
                ? 'bg-stone-800 text-stone-100 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xs:inline">批量矩阵</span>
            <span className="xs:hidden">矩阵</span>
          </button>

          <button
            onClick={() => setActiveTab('polisher')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'polisher'
                ? 'bg-stone-800 text-stone-100 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">草稿美化</span>
            <span className="sm:hidden">重构</span>
          </button>

          <button
            onClick={() => setActiveTab('masterclass')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'masterclass'
                ? 'bg-stone-800 text-stone-100 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden md:inline">美学提示词学院</span>
            <span className="md:hidden">提示词</span>
          </button>
        </nav>

        {/* Right action button */}
        <div className="flex items-center gap-2">
          {hasActivePost && onOpenMobilePreview && (
            <button
              onClick={onOpenMobilePreview}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium transition-all shadow-sm"
              title="预览小红书真机效果"
            >
              <Smartphone className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden sm:inline">真机预览</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
