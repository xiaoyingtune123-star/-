import React, { useState } from 'react';
import {
  Sparkles,
  Download,
  Smartphone,
  Layers,
  Palette,
  Eye,
  RefreshCw,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Info,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { GeneratorForm } from './components/GeneratorForm';
import { SlideCard } from './components/SlideCard';
import { CopyPanel } from './components/CopyPanel';
import { PostPreviewModal } from './components/PostPreviewModal';
import { BatchGenerator } from './components/BatchGenerator';
import { DraftPolisher } from './components/DraftPolisher';
import { PromptMasterclass } from './components/PromptMasterclass';
import { AESTHETIC_THEMES } from './data/themes';
import { XiaohongshuPost, AestheticThemeId, ContentTypeId, ToneStyleId, Slide } from './types';

// Default initial high-aesthetic post
const INITIAL_DEMO_POST: XiaohongshuPost = {
  id: 'post_initial_demo',
  topic: '25岁之后开始做减法的极简生活习惯',
  themeId: 'old_money',
  fontStyle: 'serif',
  selectedTitleIndex: 0,
  titles: [
    {
      text: '过了25岁，我开始对“繁复”产生钝感：4个精力回血的减法习惯',
      style: '认知反差',
      hookScore: 96,
      rationale: '用第一人称沉静叙事切入，避免夸张感叹号，建立高级智性共鸣。',
    },
    {
      text: '把生活调成静音模式：高质量独处的轻量生活法则',
      style: '情绪共鸣',
      hookScore: 92,
      rationale: '生活方式美学视角，强调留白与呼吸感，引发都市青年向往。',
    },
    {
      text: '不用大动干戈的减法清单：让独居出租屋越住越舒展的细节',
      style: '极简干货',
      hookScore: 89,
      rationale: '聚焦日常具象场景，高收藏转化率。',
    },
  ],
  caption: `过了 25 岁，我开始对“繁复”产生钝感。

与其不断往生活里塞满新物品和无效社交，不如主动留出 30% 的空白。

这 4 个让我精力回血的轻量习惯，或许也能给你一些呼吸的缝隙：

✦ 01. 视觉减法 · 桌面留白率 > 50%
下班回到家，视线所及之处不放杂乱零碎。一把温润的台灯、一瓶清水，就是最好的视觉放松。

✦ 02. 衣橱胶囊化 · 只留 15 件高质感单品
不再为每天穿什么消耗晨间意志力。质感大于数量，穿得舒服远比赶时髦更从容。

✦ 03. 精神静音 · 睡前 1 小时物理断网
把手机放在客厅，换成翻几页纸质书或点一支雪松香薰。高质量的睡眠是最好的抗衰老。

✦ 04. 关系降噪 · 停止向外证明自己
减少不必要的解释与附和。把宝贵的时间留给晨光、热茶和真正滋养你的人。

愿我们都能在喧嚣的日常里，找到属于自己的沉静节奏。`,
  tags: ['#极简生活', '#生活美学', '#独居日常', '#个人成长', '#自律与治愈', '#精神内耗', '#审美积累'],
  slides: [
    {
      id: 'slide_1',
      type: 'cover',
      title: '过了25岁，我开始对“繁复”产生钝感',
      subtitle: '4个精力回血的轻量减法习惯 · 让生活重新拥有呼吸感',
      badge: '静奢生活',
    },
    {
      id: 'slide_2',
      type: 'hook',
      title: '为什么我们总是感到隐形疲惫？',
      quoteText: '很多时候消耗我们的不是工作本身，而是生活里堆叠过载的琐碎与无意义的声音。',
      bullets: [
        { text: '视觉过载：目之所及被杂物塞满，大脑持续处于微兴奋状态' },
        { text: '决策过载：每天在挑选衣物、刷琐碎信息中耗尽精力' },
      ],
      badge: '认知拆解',
    },
    {
      id: 'slide_3',
      type: 'points',
      title: '01 物理空间的减法法则',
      subtitle: '把家住成让神经彻底松弛的美术馆',
      badge: '空间留白',
      bullets: [
        {
          label: '台面清零',
          text: '保持洗手台与书桌表面 60% 以上的无物留白，视觉即心情。',
          highlight: true,
        },
        {
          label: '统一色温',
          text: '全屋灯光调至 2700K 暖光，柔和的光晕是天然的情绪抚平剂。',
        },
      ],
    },
    {
      id: 'slide_4',
      type: 'comparison',
      title: '02 精力分配的质感对比',
      badge: '思维跃迁',
      comparison: {
        before: {
          title: '过去的内耗模式',
          text: '随波逐流追赶热点、囤积廉价单品、在社交中习惯性迎合与自证。',
        },
        after: {
          title: '现在的减法哲学',
          text: '专注当下体验、建立胶囊衣橱、只在滋养自己的人事物上投注注意力。',
        },
      },
    },
    {
      id: 'slide_5',
      type: 'summary',
      title: '向内探索 · 保持沉静',
      badge: '生活金句',
      takeaway: '减法不是剥夺，而是将焦点温柔地还给真正重要的事物。',
    },
  ],
  aestheticCritique: {
    aestheticScore: 98,
    toneAnalysis: '语言克制温润，彻底洗去了营销套话与廉价口癖，段落呼吸感极佳。',
    strengths: ['视觉留白设计出色', '具象细节丰富（2700K色温、胶囊衣橱）', '3:4 视觉分镜层层递进'],
    visualHierarchyTip: '建议首图选用“静奢老钱风”配色，与米白底色配合最佳。',
  },
  createdAt: Date.now(),
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'studio' | 'batch' | 'polisher' | 'masterclass'>('studio');
  const [currentPost, setCurrentPost] = useState<XiaohongshuPost>(INITIAL_DEMO_POST);
  const [selectedThemeId, setSelectedThemeId] = useState<AestheticThemeId>('old_money');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Active theme object
  const activeTheme = AESTHETIC_THEMES[selectedThemeId] || AESTHETIC_THEMES.old_money;

  // Handle post generation from GeneratorForm
  const handleGeneratePost = async (params: {
    topic: string;
    themeId: AestheticThemeId;
    contentType: ContentTypeId;
    tone: ToneStyleId;
    targetAudience: string;
    customDetails: string;
    slideCount: number;
  }) => {
    try {
      setIsGenerating(true);
      const res = await fetch('/api/generate-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!res.ok) {
        throw new Error('Failed to generate post');
      }

      const post: XiaohongshuPost = await res.json();
      setCurrentPost(post);
      setSelectedThemeId(params.themeId);
    } catch (err: any) {
      console.error('Error generating post:', err);
      alert('生成失败，请检查网络或配置后重试');
    } finally {
      setIsGenerating(false);
    }
  };

  // Update a single slide
  const handleUpdateSlide = (updatedSlide: Slide) => {
    setCurrentPost(prev => ({
      ...prev,
      slides: prev.slides.map(s => (s.id === updatedSlide.id ? updatedSlide : s)),
    }));
  };

  // Remix a single slide with AI
  const handleRemixSlide = async (slide: Slide) => {
    try {
      const res = await fetch('/api/remix-slide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slide,
          postContext: currentPost.topic,
        }),
      });
      const remixed: Slide = await res.json();
      handleUpdateSlide(remixed);
    } catch (err) {
      console.error('Failed to remix slide', err);
    }
  };

  // Switch active theme
  const handleSelectTheme = (themeId: AestheticThemeId) => {
    setSelectedThemeId(themeId);
    setCurrentPost(prev => ({
      ...prev,
      themeId,
    }));
  };

  // Switch selected title
  const handleSelectTitle = (index: number) => {
    setCurrentPost(prev => ({
      ...prev,
      selectedTitleIndex: index,
      // Also sync title to cover slide if needed
      slides: prev.slides.map((s, idx) =>
        idx === 0 ? { ...s, title: prev.titles[index]?.text || s.title } : s
      ),
    }));
  };

  // Update caption
  const handleUpdateCaption = (newCaption: string) => {
    setCurrentPost(prev => ({
      ...prev,
      caption: newCaption,
    }));
  };

  // Load a post generated from batch or polisher into the studio
  const handleLoadPostToStudio = (post: XiaohongshuPost) => {
    setCurrentPost(post);
    if (post.themeId) {
      setSelectedThemeId(post.themeId);
    }
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans-sc">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenMobilePreview={() => setIsPreviewOpen(true)}
        hasActivePost={Boolean(currentPost)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* TAB 1: STUDIO (爆款工坊) */}
        {activeTab === 'studio' && (
          <div className="space-y-8">
            {/* Top Row: Generator Form */}
            <GeneratorForm
              onGenerate={handleGeneratePost}
              isGenerating={isGenerating}
              selectedThemeId={selectedThemeId}
              onSelectTheme={handleSelectTheme}
            />

            {/* Visual Multi-Slide Cards Carousel Display */}
            {currentPost && (
              <div className="space-y-6">
                {/* Header & Theme switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-stone-900 border border-stone-800 rounded-2xl p-4 sm:p-5 shadow-lg">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Layers className="w-5 h-5 text-rose-500" />
                      <h2 className="text-lg font-bold font-serif-sc text-stone-100">
                        3:4 视觉轮播卡片设计分镜 ({currentPost.slides.length} 张)
                      </h2>
                    </div>
                    <p className="text-xs text-stone-400 font-sans-sc">
                      点击卡片文字可实时直接编辑 · 可单独下载高清图或打包批量导出
                    </p>
                  </div>

                  {/* Quick Theme Switcher Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    <span className="text-xs text-stone-500 shrink-0 flex items-center gap-1">
                      <Palette className="w-3.5 h-3.5" />
                      风格:
                    </span>
                    {Object.values(AESTHETIC_THEMES).map(th => (
                      <button
                        key={th.id}
                        onClick={() => handleSelectTheme(th.id)}
                        className={`shrink-0 px-2.5 py-1 rounded-lg text-xs transition-all flex items-center gap-1.5 ${
                          selectedThemeId === th.id
                            ? 'bg-stone-800 text-stone-100 border border-rose-500 font-semibold shadow-xs'
                            : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: th.primaryAccent }}
                        />
                        <span>{th.nameCn}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* SLIDES HORIZONTAL SCROLL GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 items-start">
                  {currentPost.slides.map((slide, idx) => (
                    <SlideCard
                      key={slide.id || idx}
                      slide={slide}
                      theme={activeTheme}
                      index={idx}
                      totalSlides={currentPost.slides.length}
                      authorName="美学生活笔记"
                      onUpdateSlide={handleUpdateSlide}
                      onRemixSlide={handleRemixSlide}
                    />
                  ))}
                </div>

                {/* BOTTOM SECTION: COPY PANEL & AI CRITIQUE */}
                <CopyPanel
                  post={currentPost}
                  onSelectTitle={handleSelectTitle}
                  onUpdateCaption={handleUpdateCaption}
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BATCH MATRIX (批量周规划矩阵) */}
        {activeTab === 'batch' && (
          <BatchGenerator onLoadPostToStudio={handleLoadPostToStudio} />
        )}

        {/* TAB 3: DRAFT POLISHER (草稿美学升华) */}
        {activeTab === 'polisher' && (
          <DraftPolisher onLoadPolishedPost={handleLoadPostToStudio} />
        )}

        {/* TAB 4: PROMPT MASTERCLASS (美学提示词方法论学院) */}
        {activeTab === 'masterclass' && <PromptMasterclass />}
      </main>

      {/* Real Phone Mockup Modal */}
      {currentPost && (
        <PostPreviewModal
          post={currentPost}
          theme={activeTheme}
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="mt-12 border-t border-stone-900 bg-stone-950 py-6 text-center text-xs text-stone-500 font-sans-sc">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 Xiaohongshu Aesthetic Post Studio · Anti-Slop AI Art Architecture</p>
          <div className="flex items-center gap-4 text-[11px] text-stone-400">
            <span>克制语调</span>
            <span>•</span>
            <span>3:4 视觉分镜</span>
            <span>•</span>
            <span>高完播率算法</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
