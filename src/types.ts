export type AestheticThemeId =
  | 'old_money'
  | 'magazine_editorial'
  | 'morandi_warm'
  | 'clean_tech'
  | 'dopamine_retro'
  | 'cafe_lifestyle'
  | 'nordic_sage'
  | 'midnight_obsidian'
  | 'french_bistro'
  | 'sunset_glow';

export interface AestheticTheme {
  id: AestheticThemeId;
  name: string;
  nameCn: string;
  vibe: string;
  description: string;
  bgGradient: string;
  cardBg: string;
  textColor: string;
  textMuted: string;
  primaryAccent: string;
  accentBg: string;
  badgeBg: string;
  badgeText: string;
  borderStyle: string;
  borderColor: string;
  fontClass: string;
  watermarkColor: string;
  paperTexture?: boolean;
  shadowStyle: string;
}

export type ContentTypeId =
  | 'practical_guide'
  | 'authentic_review'
  | 'emotional_lifestyle'
  | 'anti_pitfall'
  | 'curated_list'
  | 'micro_story'
  | 'visual_framework';

export interface ContentTypeOption {
  id: ContentTypeId;
  label: string;
  labelEn: string;
  desc: string;
  iconName: string;
  defaultBadge: string;
}

export type ToneStyleId =
  | 'restrained_sophisticated'
  | 'warm_bestie'
  | 'sharp_insider'
  | 'poetic_literary'
  | 'structured_pro';

export interface ToneStyleOption {
  id: ToneStyleId;
  label: string;
  desc: string;
  antiSlopRules: string;
}

export interface BulletPoint {
  label?: string;
  text: string;
  highlight?: boolean;
}

export interface ComparisonBlock {
  before: { title: string; text: string; badge?: string };
  after: { title: string; text: string; badge?: string };
}

export interface StepBlock {
  stepNumber: number;
  title: string;
  desc: string;
}

export interface ChecklistItem {
  item: string;
  checked?: boolean;
  note?: string;
}

export type SlideType =
  | 'cover'
  | 'hook'
  | 'points'
  | 'quote'
  | 'comparison'
  | 'steps'
  | 'checklist'
  | 'summary';

export interface Slide {
  id: string;
  type: SlideType;
  title: string;
  subtitle?: string;
  badge?: string;
  quoteText?: string;
  quoteAuthor?: string;
  bullets?: BulletPoint[];
  comparison?: ComparisonBlock;
  steps?: StepBlock[];
  checklist?: ChecklistItem[];
  takeaway?: string;
  footerNote?: string;
  bgImage?: string;
}

export interface TitleOption {
  text: string;
  style: string;
  hookScore: number; // 1-100
  rationale: string;
}

export interface AestheticCritique {
  aestheticScore: number; // 1-100
  toneAnalysis: string;
  strengths: string[];
  visualHierarchyTip: string;
}

export interface XiaohongshuPost {
  id: string;
  topic: string;
  titles: TitleOption[];
  selectedTitleIndex: number;
  caption: string;
  tags: string[];
  themeId: AestheticThemeId;
  fontStyle: 'serif' | 'sans' | 'display' | 'mono';
  slides: Slide[];
  createdAt: number;
  aestheticCritique: AestheticCritique;
}

export interface BatchDayPlan {
  day: number;
  topic: string;
  angle: string;
  coverTitle: string;
  themeId: AestheticThemeId;
  contentType: ContentTypeId;
  generatedPost?: XiaohongshuPost;
  status: 'idle' | 'generating' | 'completed' | 'failed';
}

export interface PromptFormula {
  id: string;
  title: string;
  category: string;
  tagline: string;
  whyGptFails: string;
  aestheticFix: string;
  fullPromptTemplate: string;
  exampleInput: string;
  exampleOutputPreview: {
    badExample: string;
    aestheticExample: string;
  };
}
