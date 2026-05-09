export type Locale = "en" | "zh";

export type NavKey = "home" | "about" | "content" | "works" | "contact";

export type ContentCopy = {
  nav: Record<NavKey, string>;
  localeToggle: { en: string; zh: string };
  hero: {
    kicker: string;
    role: string;
    slogan: string;
    ctaWork: string;
    ctaContact: string;
    bioHeading: string;
    /** 首屏「个人简介」段落，不含姓名与公司与具体指标 */
    bioParagraphs: string[];
  };
  about: {
    sectionLabel: string;
    lead: string;
    paragraphs: string[];
  };
  pillars: {
    sectionLabel: string;
    title: string;
    items: { title: string; description: string; tags: string[] }[];
  };
  works: {
    sectionLabel: string;
    title: string;
    comingSoon: string;
  };
  contact: {
    sectionLabel: string;
    titleLine1: string;
    titleLine2: string;
    labels: {
      email: string;
      github: string;
    };
  };
  footer: {
    note: string;
  };
};

/** 联系与 Hero 社交入口（请将 GitHub 改为你的主页） */
export const socialUrls = {
  email: "mailto:1577280590@qq.com",
  github: "https://github.com/",
};

export const contentByLocale: Record<Locale, ContentCopy> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      content: "Content",
      works: "Works",
      contact: "Contact",
    },
    localeToggle: { en: "EN", zh: "中" },
    hero: {
      kicker: "Creator",
      role: "AI Explorer | Imaging Algorithm Design",
      slogan:
        "Sharing stories about lifestyle, creativity, and digital culture.",
      ctaWork: "View My Work",
      ctaContact: "Contact",
      bioHeading: "Bio",
      bioParagraphs: [
        "Background in computational imaging: master’s studies at Beijing Institute of Technology (imaging-related track) and a bachelor’s degree from Shenzhen University—rooted in optics and engineering.",
        "Hands-on experience across mobile imaging quality pipelines—tone mapping, video imaging chains, lightweight deployment—and robotics-oriented vision work such as ISP tuning and imaging evaluation. Project-wise, I’ve worked on HDR imaging systems for demanding lighting conditions, imaging pipelines supporting navigation-style applications, and research-oriented generative imaging for OCT-style setups. Descriptions stay directional, without naming organizations or quoting metrics.",
        "Comfortable with ISP-aware imaging stacks and deep-learning modules; everyday tooling includes Python, C++, PyTorch, and standard engineering workflows. I especially lean into vibe coding—using AI-assisted development to turn ideas into runnable prototypes quickly and iterate with clarity.",
      ],
    },
    about: {
      sectionLabel: "— 01 About —",
      lead: "I create content at the intersection of life, creativity, and digital culture.",
      paragraphs: [
        "I'm a content creator and storyteller—building a calm, thoughtful presence across video and social platforms.",
        "My focus spans lifestyle, personal growth, digital tools, and visual craft. I care about rhythm, honesty, and clarity: turning lived experience into content that feels useful, human, and beautifully composed.",
        "This isn't just documentation—it's translation. I aim to connect ideas with emotion and deliver narratives that audiences remember—and brands can trust.",
      ],
    },
    pillars: {
      sectionLabel: "— 02 Content —",
      title: "Content Pillars",
      items: [
        {
          title: "AI Workflow",
          description:
            "Practical pipelines—prompting, tooling, and repeatable workflows that turn ideas into builds.",
          tags: ["LLM", "automation", "workflow"],
        },
        {
          title: "Imaging & Algorithms",
          description:
            "Visual systems and computational imagery—where aesthetics meet engineering constraints.",
          tags: ["vision", "graphics", "algorithms"],
        },
        {
          title: "Personal Life",
          description:
            "Quiet, grounded slices of life—rhythm, habits, and the human texture behind the work.",
          tags: ["life", "notes", "moments"],
        },
      ],
    },
    works: {
      sectionLabel: "— 03 Works —",
      title: "Selected Works",
      comingSoon: "Coming soon.",
    },
    contact: {
      sectionLabel: "— 04 Contact —",
      titleLine1: "Thank you.",
      titleLine2: "LET'S CREATE SOMETHING TOGETHER",
      labels: {
        email: "Email",
        github: "GitHub",
      },
    },
    footer: {
      note: "© 2026 Eddie Chen. Crafted with intention.",
    },
  },
  zh: {
    nav: {
      home: "首页",
      about: "关于",
      content: "内容",
      works: "作品",
      contact: "联系",
    },
    localeToggle: { en: "EN", zh: "中" },
    hero: {
      kicker: "创作者",
      role: "AI探索者 | 影像算法设计",
      slogan: "分享关于生活方式、创造力与数字文化的故事。",
      ctaWork: "查看作品",
      ctaContact: "联系",
      bioHeading: "个人简介",
      bioParagraphs: [
        "教育背景：北京理工大学硕士（影像相关方向）；理工与光电基础，长期关注计算影像与算法工程化。",
        "工作与实习经历集中于移动影像画质与视频链路（如 ToneMapping、管线优化与端侧部署），以及机器视觉方向的成像标定与评测。项目涉及高动态场景成像与导航类影像系统设计、以及图像生成式相关课题。",
        "熟悉 ISP 与深度学习影像模块，日常使用 Python、C++、PyTorch 及常规工程工具链。擅长 vibe coding：习惯用 AI 辅助编程，把想法快速落成可运行原型，缩短从构思到验证的路径。",
      ],
    },
    about: {
      sectionLabel: "— 01 关于 —",
      lead: "我在生活、创造力与数字文化的交汇处创作内容。",
      paragraphs: [
        "我是一名 AI 与影像方向的创作者，在各平台以克制而真诚的方式记录探索过程。",
        "我关注生活方式、个人成长、数字工具与审美表达。比起堆砌素材，我更在意节奏、诚恳与清晰：把真实体验转化为有价值、有美感、能与人产生连接的内容。",
        "我相信好的内容是一种「翻译」——把复杂的体验讲清楚，把情绪与观点稳稳地交给观众；也为品牌提供可信赖的叙事与合作体验。",
      ],
    },
    pillars: {
      sectionLabel: "— 02 内容 —",
      title: "内容支柱",
      items: [
        {
          title: "AI工作流",
          description:
            "把想法落成可复用的流程：提示词、工具链与自动化，让创作更稳定、更可迭代。",
          tags: ["LLM", "自动化", "workflow"],
        },
        {
          title: "影像算法",
          description:
            "视觉系统与计算影像——审美与工程约束并存，探索算法如何塑造画面与叙事。",
          tags: ["视觉", "图形", "算法"],
        },
        {
          title: "个人生活",
          description:
            "温和的生活切片：节奏、习惯与真实纹理，让作品背后始终有一个人。",
          tags: ["生活", "记录", "日常"],
        },
      ],
    },
    works: {
      sectionLabel: "— 03 作品 —",
      title: "代表作品",
      comingSoon: "即将推出",
    },
    contact: {
      sectionLabel: "— 04 联系 —",
      titleLine1: "感谢到访。",
      titleLine2: "一起创造一些东西",
      labels: {
        email: "邮箱",
        github: "GitHub",
      },
    },
    footer: {
      note: "© 2026 Eddie Chen。克制而有分寸地创作。",
    },
  },
};

/** 导航锚点 id（与 Navbar href 对应） */
export const sectionIds: Record<NavKey, string> = {
  home: "home",
  about: "about",
  content: "content",
  works: "works",
  contact: "contact",
};

/** 博主展示名（Hero 大标题） */
export const creatorName = "Eddie Chen";
