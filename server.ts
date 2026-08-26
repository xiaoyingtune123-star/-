import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize GenAI instance
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not set. Requests requiring AI will fail.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// System instructions for generating high-aesthetic Xiaohongshu posts
const XIAOHONGSHU_AESTHETIC_SYSTEM_PROMPT = `
你是一位顶级的小红书视觉设计与爆款美学主理人（Aesthetic Art Director & Viral Content Architect）。
你的核心使命是帮助用户打破普通大语言模型（如标准 GPT）生成的“廉价营销口癖模板”，产出具有【极高审美质感、舒适呼吸感、高完播率、高收藏率】的专业级小红书图文内容与 3:4 视觉多图轮播卡片。

【AI 模板化恶疾与严格禁令】
1. 严禁使用泛滥廉价口癖：绝绝子、家人们、吐血整理、闭眼入、按头安利、必须冲、神仙好物、不允许你不知道、美哭了、吹爆、泰裤辣、跪求。
2. 严禁夸张情绪感叹号堆砌与无意义鸡汤说教。
3. 严禁 Emoji 视觉污染（严禁每句话开头结尾都塞一堆 Emoji，只允许用 1-2 个清雅 Emoji 作为层次分割）。
4. 语言风格要求：克制、温润、智性、有细节颗粒度（包含具体时间、光影、触感、数字或真实体验），像一位审美极佳的生活家在便签上的真诚记录。

【3:4 视觉卡片多图轮播规范】
小红书的核心是视觉。必须为该主题量身定制 4-6 张【3:4 比例】视觉卡片数据：
- Slide 1 [cover]: 封面必须具备高反差视觉吸引力，标题精炼（不超过14字），有标签小胶囊（Badge）和作者审美标识。
- Slide 2 [hook]: 痛点破题、认知反差或引言金句，引导读者继续滑屏。
- Slide 3-4 [points / steps / comparison / checklist]: 高密度且结构清晰的美学干货，每个点必须有精辟小标题 + 深度说明。
- Final Slide [summary]: 核心行动法则、一句话收官金句与温暖的互动收藏提示。
`;

// API: Generate complete aesthetic post + 3:4 visual card carousel
app.post('/api/generate-post', async (req, res) => {
  try {
    const {
      topic,
      themeId = 'old_money',
      contentType = 'practical_guide',
      tone = 'restrained_sophisticated',
      targetAudience = '追求品质生活与高审美提升的年轻人',
      customDetails = '',
      slideCount = 5,
    } = req.body;

    if (!topic || typeof topic !== 'string') {
      return res.status(400).json({ error: 'Topic is required' });
    }

    const ai = getGenAI();

    const userPrompt = `
请为以下主题创作一篇具有极致美感的小红书图文方案，包含完整文案与 ${slideCount} 张 3:4 轮播视觉卡片：

【主题】：${topic}
【视觉风格】：${themeId}
【内容形态】：${contentType}
【语气基调】：${tone}
【目标受众】：${targetAudience}
${customDetails ? `【用户补充背景/定制要求】：${customDetails}` : ''}

请严格按照 JSON 格式输出，包含：
1. titles: 3个不同视角的非套路爆款标题（带 hookScore 和 rationale 解析）
2. caption: 排版优雅、带呼吸感与适度 Emoji 的正文文案
3. tags: 6-8 个高精准度小红书搜索标签
4. slides: 对应 ${slideCount} 张视觉卡片的完整数据结构（包含封面、破题、干货要点、总结）
5. aestheticCritique: 审美分析报告（美感评分、优势点、层级建议）
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: XIAOHONGSHU_AESTHETIC_SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING, description: 'Title text' },
                  style: { type: Type.STRING, description: 'Angle/style name, e.g. 认知反差 / 情绪共鸣 / 极简沉浸' },
                  hookScore: { type: Type.INTEGER, description: 'Estimated hook strength (1-100)' },
                  rationale: { type: Type.STRING, description: 'Why this title works without being clickbait' },
                },
                required: ['text', 'style', 'hookScore', 'rationale'],
              },
            },
            caption: {
              type: Type.STRING,
              description: 'Full Xiaohongshu body text formatted with clean spacing and subtle emojis',
            },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Topic hashtags including # symbol',
            },
            slides: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: {
                    type: Type.STRING,
                    description: 'One of: cover, hook, points, quote, comparison, steps, checklist, summary',
                  },
                  title: { type: Type.STRING, description: 'Main heading on the slide' },
                  subtitle: { type: Type.STRING, description: 'Secondary heading' },
                  badge: { type: Type.STRING, description: 'Top badge text e.g. 美学生活 / 避坑思考 / 01' },
                  quoteText: { type: Type.STRING, description: 'Quote text if type is quote or hook' },
                  quoteAuthor: { type: Type.STRING, description: 'Quote author/source' },
                  bullets: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        label: { type: Type.STRING, description: 'Bullet key word' },
                        text: { type: Type.STRING, description: 'Bullet description' },
                        highlight: { type: Type.BOOLEAN, description: 'Whether to highlight this point' },
                      },
                      required: ['text'],
                    },
                  },
                  comparison: {
                    type: Type.OBJECT,
                    properties: {
                      before: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          text: { type: Type.STRING },
                          badge: { type: Type.STRING },
                        },
                      },
                      after: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          text: { type: Type.STRING },
                          badge: { type: Type.STRING },
                        },
                      },
                    },
                  },
                  steps: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        stepNumber: { type: Type.INTEGER },
                        title: { type: Type.STRING },
                        desc: { type: Type.STRING },
                      },
                    },
                  },
                  checklist: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        item: { type: Type.STRING },
                        checked: { type: Type.BOOLEAN },
                        note: { type: Type.STRING },
                      },
                    },
                  },
                  takeaway: { type: Type.STRING, description: 'Key takeaway message' },
                  footerNote: { type: Type.STRING, description: 'Subtle bottom footer hint' },
                },
                required: ['id', 'type', 'title'],
              },
            },
            aestheticCritique: {
              type: Type.OBJECT,
              properties: {
                aestheticScore: { type: Type.INTEGER, description: 'Aesthetic rating out of 100' },
                toneAnalysis: { type: Type.STRING, description: 'Analysis of why this copy feels refined' },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                visualHierarchyTip: { type: Type.STRING, description: 'Practical design advice for publishing' },
              },
              required: ['aestheticScore', 'toneAnalysis', 'strengths', 'visualHierarchyTip'],
            },
          },
          required: ['titles', 'caption', 'tags', 'slides', 'aestheticCritique'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');

    // Attach metadata
    const post = {
      id: 'post_' + Date.now(),
      topic,
      themeId,
      fontStyle: 'serif',
      selectedTitleIndex: 0,
      titles: parsed.titles || [],
      caption: parsed.caption || '',
      tags: parsed.tags || [],
      slides: (parsed.slides || []).map((s: any, idx: number) => ({
        ...s,
        id: s.id || `slide_${idx + 1}_${Date.now()}`,
      })),
      aestheticCritique: parsed.aestheticCritique || {
        aestheticScore: 92,
        toneAnalysis: '文字克制且具有沉浸感，摆脱了机械化模板。',
        strengths: ['排版呼吸感强', '信息密度与审美留白平衡', '视觉分镜清晰'],
        visualHierarchyTip: '建议首图使用大字号衬线体，保持 30% 以上视觉留白。',
      },
      createdAt: Date.now(),
    };

    res.json(post);
  } catch (error: any) {
    console.error('Error in /api/generate-post:', error);
    res.status(500).json({ error: error.message || 'Failed to generate post' });
  }
});

// API: Polish & elevate rough draft into high-aesthetic Xiaohongshu format
app.post('/api/polish-draft', async (req, res) => {
  try {
    const { roughDraft, tone = 'restrained_sophisticated', targetTheme = 'old_money' } = req.body;

    if (!roughDraft) {
      return res.status(400).json({ error: 'Draft content is required' });
    }

    const ai = getGenAI();

    const prompt = `
请将以下用户提供的草稿（或者普通大模型生成的套路化文案），进行【深度美学升华与排版重构】：

【原始草稿】：
${roughDraft}

【改造目标】：
1. 彻底剔除所有廉价网络热词（如家人们、绝绝子、吐血整理、闭眼冲等）。
2. 将语感重构为【${tone}】，提升文字颗粒度与高级美感。
3. 拆解为 4-5 张 3:4 视觉轮播卡片，并生成高质量正文文案与精准标签。
4. 给出 3 个吸睛而不浮夸的高级标题。
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: XIAOHONGSHU_AESTHETIC_SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  style: { type: Type.STRING },
                  hookScore: { type: Type.INTEGER },
                  rationale: { type: Type.STRING },
                },
                required: ['text', 'style', 'hookScore', 'rationale'],
              },
            },
            caption: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            beforeAfterComparison: {
              type: Type.OBJECT,
              properties: {
                originalFlaws: { type: Type.ARRAY, items: { type: Type.STRING } },
                aestheticImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
            },
            slides: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { type: Type.STRING },
                  title: { type: Type.STRING },
                  subtitle: { type: Type.STRING },
                  badge: { type: Type.STRING },
                  quoteText: { type: Type.STRING },
                  bullets: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        label: { type: Type.STRING },
                        text: { type: Type.STRING },
                        highlight: { type: Type.BOOLEAN },
                      },
                      required: ['text'],
                    },
                  },
                  takeaway: { type: Type.STRING },
                  footerNote: { type: Type.STRING },
                },
                required: ['id', 'type', 'title'],
              },
            },
            aestheticCritique: {
              type: Type.OBJECT,
              properties: {
                aestheticScore: { type: Type.INTEGER },
                toneAnalysis: { type: Type.STRING },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                visualHierarchyTip: { type: Type.STRING },
              },
            },
          },
          required: ['titles', 'caption', 'tags', 'slides'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/polish-draft:', error);
    res.status(500).json({ error: error.message || 'Failed to polish draft' });
  }
});

// API: Batch plan generator (generate 5-7 days of thematic aesthetic posts)
app.post('/api/generate-batch', async (req, res) => {
  try {
    const { niche, daysCount = 5, audience = '高品位都市青年' } = req.body;

    if (!niche) {
      return res.status(400).json({ error: 'Niche topic is required' });
    }

    const ai = getGenAI();

    const prompt = `
请为小红书垂直领域【${niche}】规划一套连续 ${daysCount} 天的【高审美、差异化、多角度】选题与视觉排版规划矩阵。
目标受众：${audience}。

要求避免同质化，涵盖不同内容形态（如干货指南、真实测评、反常识思考、极简清单、情绪共鸣），并匹配最适合的美学视觉主题（old_money, magazine_editorial, morandi_warm, clean_tech, dopamine_retro, cafe_lifestyle, nordic_sage, midnight_obsidian）。
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: XIAOHONGSHU_AESTHETIC_SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nicheOverview: { type: Type.STRING },
            aestheticStrategy: { type: Type.STRING },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  topic: { type: Type.STRING },
                  angle: { type: Type.STRING },
                  coverTitle: { type: Type.STRING },
                  themeId: { type: Type.STRING },
                  contentType: { type: Type.STRING },
                  coreHook: { type: Type.STRING },
                  keyTakeaways: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['day', 'topic', 'angle', 'coverTitle', 'themeId', 'contentType'],
              },
            },
          },
          required: ['days', 'aestheticStrategy'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/generate-batch:', error);
    res.status(500).json({ error: error.message || 'Failed to generate batch plan' });
  }
});

// API: Remix or rewrite an individual slide
app.post('/api/remix-slide', async (req, res) => {
  try {
    const { slide, targetType, postContext } = req.body;

    if (!slide) {
      return res.status(400).json({ error: 'Slide data is required' });
    }

    const ai = getGenAI();

    const prompt = `
请将以下小红书 3:4 卡片进行【美学重构与排版升级】。
当前卡片内容：${JSON.stringify(slide)}
目标卡片类型：${targetType || slide.type}
所属全文主题背景：${postContext || '生活美学与深度思考'}

请重新精简文字，突出重点金句，适配 3:4 视觉比例，输出符合规范的单张卡片 JSON。
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: XIAOHONGSHU_AESTHETIC_SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            badge: { type: Type.STRING },
            quoteText: { type: Type.STRING },
            bullets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  text: { type: Type.STRING },
                  highlight: { type: Type.BOOLEAN },
                },
              },
            },
            takeaway: { type: Type.STRING },
            footerNote: { type: Type.STRING },
          },
          required: ['title'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({
      ...slide,
      ...parsed,
      type: targetType || slide.type,
    });
  } catch (error: any) {
    console.error('Error in /api/remix-slide:', error);
    res.status(500).json({ error: error.message || 'Failed to remix slide' });
  }
});

// API health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: Date.now(),
  });
});

// Vite middleware setup
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Xiaohongshu Aesthetic Post Studio running on port ${PORT}`);
  });
}

start();
