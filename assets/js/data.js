(() => {
  'use strict';

  const site = {
    brand: 'EpochTX',
    domain: 'https://epochtxhub.com',
    host: 'epochtxhub.com',
    email: 'admin@epochtxhub.com',
    defaultLang: 'zh',
    supportedLangs: ['zh', 'en'],
    avatar: {
      src: 'assets/avatar-640.webp',
      small: 'assets/avatar-256.webp',
      fallback: 'assets/epochtx-cat.jpeg',
      width: 640,
      height: 640
    },
    ogImage: 'https://epochtxhub.com/assets/og-card.png',
    techStack: [
      'TypeScript',
      'JavaScript',
      'Node.js',
      'React',
      'Python',
      'Cloudflare'
    ],
    socials: [
      {
        id: 'email',
        icon: 'mail',
        url: 'mailto:admin@epochtxhub.com',
        external: false,
        primary: true,
        zh: {
          label: '邮箱',
          value: 'admin@epochtxhub.com',
          ariaLabel: '发送邮件给 EpochTX'
        },
        en: {
          label: 'Email',
          value: 'admin@epochtxhub.com',
          ariaLabel: 'Send an email to EpochTX'
        }
      },
      {
        id: 'github',
        icon: 'github',
        url: 'https://github.com/EpochTX',
        external: true,
        primary: true,
        zh: {
          label: 'GitHub',
          value: '@EpochTX',
          ariaLabel: '访问 EpochTX 的 GitHub 主页'
        },
        en: {
          label: 'GitHub',
          value: '@EpochTX',
          ariaLabel: 'Visit EpochTX on GitHub'
        }
      },
      {
        id: 'telegram',
        icon: 'send',
        url: 'https://t.me/despairbad',
        external: true,
        primary: true,
        zh: {
          label: 'Telegram',
          value: '@despairbad',
          ariaLabel: '通过 Telegram 联系 EpochTX'
        },
        en: {
          label: 'Telegram',
          value: '@despairbad',
          ariaLabel: 'Contact EpochTX on Telegram'
        }
      },
      {
        id: 'bilibili',
        icon: 'tv',
        url: 'https://space.bilibili.com/475622047',
        external: true,
        primary: false,
        zh: {
          label: 'Bilibili',
          value: 'UID 475622047',
          ariaLabel: '访问 EpochTX 的 Bilibili 主页'
        },
        en: {
          label: 'Bilibili',
          value: 'UID 475622047',
          ariaLabel: 'Visit EpochTX on Bilibili'
        }
      },
      {
        id: 'twitter',
        icon: 'twitter',
        url: 'https://twitter.com/choukingsum',
        external: true,
        primary: false,
        zh: {
          label: 'X / Twitter',
          value: '@choukingsum',
          ariaLabel: '访问 EpochTX 的 X / Twitter 主页'
        },
        en: {
          label: 'X / Twitter',
          value: '@choukingsum',
          ariaLabel: 'Visit EpochTX on X / Twitter'
        }
      }
    ]
  };

  const nav = [
    { id: 'home', href: 'index.html', key: 'nav.home', icon: 'home' },
    { id: 'projects', href: 'projects.html', key: 'nav.projects', icon: 'layers' },
    { id: 'tools', href: 'tools.html', key: 'nav.tools', icon: 'wrench' },
    { id: 'life', href: 'life.html', key: 'nav.life', icon: 'camera' }
  ];

  const homeTabs = [
    { id: 'home', key: 'home.tab.home' },
    { id: 'projects', key: 'home.tab.projects' },
    { id: 'experience', key: 'home.tab.experience' },
    { id: 'life', key: 'home.tab.life' },
    { id: 'about', key: 'home.tab.about' }
  ];

  const projects = [
    {
      id: 'guantian',
      category: 'web',
      featured: true,
      isTool: true,
      builtIn: false,
      icon: 'cloud-sun',
      tone: 'sky',
      url: 'https://weather.epochtxhub.com',
      external: true,
      tags: ['Web App', 'Multi-Source'],
      zh: {
        kind: '天气对比',
        title: '观天',
        desc: '把多个来源的天气预报放在一起并排查看，直观对比不同来源的天气数据。',
        cta: '打开观天'
      },
      en: {
        kind: 'Weather',
        title: 'Guantian',
        desc: 'Compare weather forecasts from multiple sources side by side at a glance.',
        cta: 'Open Guantian'
      }
    },
    {
      id: 'net-sight',
      category: 'tool',
      featured: true,
      isTool: true,
      builtIn: true,
      icon: 'globe',
      tone: 'teal',
      url: 'ip.html',
      external: false,
      tags: ['JavaScript', 'DNS / ASN', 'OpenStreetMap'],
      zh: {
        kind: '网络工具',
        title: 'NET SIGHT · IP 查询',
        desc: '同页对比本地直连 IP 与公网出口 IP，支持域名 DNS 查询、ASN 信息与地理位置地图。',
        cta: '打开查询'
      },
      en: {
        kind: 'Network',
        title: 'NET SIGHT · IP Lookup',
        desc: 'Compare local direct IP against public exit IP, with domain DNS lookup, ASN info, and geolocation maps.',
        cta: 'Open Tool'
      }
    },
    {
      id: 'lucky-draw',
      category: 'tool',
      featured: true,
      isTool: true,
      builtIn: true,
      icon: 'dices',
      tone: 'mint',
      url: 'chouqian.html',
      external: false,
      tags: ['JavaScript', 'Local Storage', 'Utility'],
      zh: {
        kind: '日常工具',
        title: '幸运抽签站',
        desc: '支持列表抽签、数字范围、是 / 否与权重概率，附带本地历史记录，帮日常做个轻松决定。',
        cta: '开始抽签'
      },
      en: {
        kind: 'Utility',
        title: 'Lucky Draw',
        desc: 'List picks, number ranges, yes/no, and weighted probability draws with local history for everyday choices.',
        cta: 'Open Tool'
      }
    },
    {
      id: 'skillbench',
      category: 'ai',
      featured: true,
      isTool: false,
      builtIn: false,
      icon: 'terminal',
      tone: 'slate',
      url: 'https://github.com/EpochTX/skillbench',
      repoUrl: 'https://github.com/EpochTX/skillbench',
      npmUrl: 'https://www.npmjs.com/package/skillbench-ai',
      external: true,
      tags: ['TypeScript', 'Node.js', 'CLI', 'npm'],
      zh: {
        kind: 'AI · 开发工具',
        title: 'SkillBench',
        desc: '面向 AI Agent Skills 与指令文件的开源基准测试、检查器与跨 Agent 兼容性检测工具。',
        cta: '查看仓库'
      },
      en: {
        kind: 'AI & Dev Tool',
        title: 'SkillBench',
        desc: 'Open-source benchmark, linter, and cross-agent compatibility checker for AI Agent Skills and instruction files.',
        cta: 'View Repo'
      }
    },
    {
      id: 'chatgpt-exporter',
      category: 'ai',
      featured: false,
      isTool: true,
      builtIn: false,
      icon: 'download',
      tone: 'teal',
      url: 'https://github.com/EpochTX/ChatGPT_Exporter',
      repoUrl: 'https://github.com/EpochTX/ChatGPT_Exporter',
      external: true,
      tags: ['JavaScript', 'Userscript', 'ZIP'],
      zh: {
        kind: 'AI · 浏览器脚本',
        title: 'ChatGPT Exporter',
        desc: '批量导出 ChatGPT 对话记录（支持归档、Team / Enterprise 与 Projects），本地打包为 JSON、Markdown 或 HTML 的 ZIP 压缩包。',
        cta: '查看脚本'
      },
      en: {
        kind: 'Userscript',
        title: 'ChatGPT Exporter',
        desc: 'Batch export ChatGPT conversations (including archived, Team/Enterprise, and Projects) locally as JSON, Markdown, or HTML ZIP archives.',
        cta: 'View Script'
      }
    },
    {
      id: 'internet-chaos-simulator',
      category: 'web',
      featured: false,
      isTool: true,
      builtIn: false,
      icon: 'activity',
      tone: 'sky',
      url: 'https://internet-chaos-simulator.epochtxdev.chatgpt.site',
      repoUrl: 'https://github.com/EpochTX/Internet-Chaos-Simulator',
      external: true,
      tags: ['TypeScript', 'Service Worker', 'Web Lab'],
      zh: {
        kind: 'Web 实验室',
        title: 'Internet Chaos Simulator',
        desc: '基于 Service Worker 的浏览器弱网实验室，主动注入延迟、丢包、DNS 故障、限速与 HTTP 错误以打磨界面韧性。',
        cta: '打开实验室'
      },
      en: {
        kind: 'Web Lab',
        title: 'Internet Chaos Simulator',
        desc: 'Browser resilience lab injecting latency, packet loss, DNS failure, bandwidth throttling, and HTTP errors via Service Worker.',
        cta: 'Launch Lab'
      }
    },
    {
      id: 'step-keeper',
      category: 'web',
      featured: false,
      isTool: true,
      builtIn: false,
      icon: 'footprints',
      tone: 'mint',
      url: 'https://step.epochtxhub.com',
      repoUrl: 'https://github.com/EpochTX/Step-keeper',
      external: true,
      tags: ['TypeScript', 'Web App'],
      zh: {
        kind: 'Web 应用',
        title: 'Step Keeper',
        desc: '个人 Zepp Life 步数控制台，提供区间滑块、确认流程与服务端提交。',
        cta: '打开应用'
      },
      en: {
        kind: 'Web App',
        title: 'Step Keeper',
        desc: 'Personal Zepp Life step console with range sliders, confirmation flow, and server-side submission.',
        cta: 'Open App'
      }
    },
    {
      id: 'openaism',
      category: 'ai',
      featured: false,
      isTool: false,
      builtIn: false,
      icon: 'sparkles',
      tone: 'slate',
      url: 'https://github.com/EpochTX/OpenAIsm',
      repoUrl: 'https://github.com/EpochTX/OpenAIsm',
      external: true,
      tags: ['JavaScript', 'Tampermonkey', 'Userscript'],
      zh: {
        kind: 'AI · 浏览器脚本',
        title: 'OpenAIsm',
        desc: '轻量级 Tampermonkey 油猴脚本，对比 ChatGPT 请求模型与实际返回标签，并内置 ChatGPT / Gemini 快捷切换。',
        cta: '查看脚本'
      },
      en: {
        kind: 'Userscript',
        title: 'OpenAIsm',
        desc: 'Lightweight Tampermonkey userscript comparing requested ChatGPT models against actual response tags, plus a ChatGPT/Gemini quick switcher.',
        cta: 'View Script'
      }
    },
    {
      id: 'freegame-radar',
      category: 'opensource',
      featured: false,
      isTool: false,
      builtIn: false,
      icon: 'radar',
      tone: 'mint',
      url: 'https://github.com/EpochTX/freegame',
      repoUrl: 'https://github.com/EpochTX/freegame',
      external: true,
      tags: ['Python', 'GitHub Actions', 'Automation'],
      zh: {
        kind: '自动化脚本',
        title: 'FreeGame Radar',
        desc: '基于 GitHub Actions 的限免追踪雷达，定时监测 Epic Games Store 与 Steam 免费游戏，可选 iOS Bark 或 Android ntfy 提醒。',
        cta: '查看仓库'
      },
      en: {
        kind: 'Automation',
        title: 'FreeGame Radar',
        desc: 'GitHub Actions radar monitoring Epic Games Store & Steam freebies with optional iOS Bark or Android ntfy alerts.',
        cta: 'View Repo'
      }
    },
    {
      id: 'proxy-rulesets',
      category: 'opensource',
      featured: false,
      isTool: true,
      builtIn: false,
      icon: 'route',
      tone: 'teal',
      url: 'https://github.com/EpochTX/EpochTX/tree/main/rules',
      repoUrl: 'https://github.com/EpochTX/EpochTX/tree/main/rules',
      external: true,
      tags: ['Surge', 'Loon', 'Mihomo', 'Quantumult X'],
      zh: {
        kind: '分流规则',
        title: '跨平台分流规则',
        desc: '持续维护的 Surge、Loon、Shadowrocket、Mihomo / Clash Meta 与 Quantumult X 规则集，覆盖国际 AI 服务、Agent 与香港银行。',
        cta: '查看规则'
      },
      en: {
        kind: 'Routing Rules',
        title: 'Proxy Rulesets',
        desc: 'Maintained Surge, Loon, Shadowrocket, Mihomo / Clash Meta, and Quantumult X routing rules for international AI services, Agents, and HK banks.',
        cta: 'View Rules'
      }
    }
  ];

  const journey = [
    {
      id: 'my-site',
      num: '01',
      href: 'index.html',
      external: false,
      icon: 'compass',
      zh: {
        label: '起点',
        title: '搭起自己的小站',
        desc: '整理 epochtxhub.com，把个人简介、开源项目、实用工具和屏幕之外的生活切片收在同一个地方。'
      },
      en: {
        label: 'Foundation',
        title: 'Building a corner of the web',
        desc: 'Set up epochtxhub.com to keep projects, practical tools, and everyday moments in one calm home.'
      }
    },
    {
      id: 'practical-tools',
      num: '02',
      href: 'tools.html',
      external: false,
      icon: 'wrench',
      zh: {
        label: '实用工具',
        title: '把日常小问题做成顺手工具',
        desc: '从多源天气对比的观天、本地与出口网络检测的 NET SIGHT，到轻量做决定的幸运抽签站，都从真实使用里长出来。'
      },
      en: {
        label: 'Everyday Tools',
        title: 'Tools born from daily questions',
        desc: 'Guantian for side-by-side forecasts, NET SIGHT for network diagnostics, and Lucky Draw for quick everyday choices.'
      }
    },
    {
      id: 'open-source-labs',
      num: '03',
      href: 'projects.html',
      external: false,
      icon: 'code-2',
      zh: {
        label: '开源与实验',
        title: '折腾 AI 工作流与浏览器实验室',
        desc: '用 TypeScript、JavaScript 与 Python 持续打造 SkillBench、ChatGPT Exporter、Internet Chaos Simulator 等开源项目与分流规则。'
      },
      en: {
        label: 'Open Source',
        title: 'AI workflows & browser experiments',
        desc: 'Building open-source projects with TypeScript, JavaScript, and Python — including SkillBench, ChatGPT Exporter, and Internet Chaos Simulator.'
      }
    },
    {
      id: 'stay-curious',
      num: '04',
      href: 'https://github.com/EpochTX',
      external: true,
      icon: 'sparkles',
      zh: {
        label: '持续进行',
        title: '写点代码，保持好奇',
        desc: '在日常使用里慢慢打磨细节，继续尝试新想法，也为屏幕之外的风景留一块慢慢填满的空间。'
      },
      en: {
        label: 'Ongoing',
        title: 'Code a little. Stay curious.',
        desc: 'Refining details through real use, following new curiosities, and leaving quiet room for life beyond the screen.'
      }
    }
  ];

  const i18n = {
    zh: {
      // Site & common
      'site.brand': 'EpochTX',
      'site.subtitle': '个人主页',
      'site.tagline': '写点代码，保持好奇。',
      'site.status': '保持好奇，慢慢来。',
      'site.footNote': '互联网里的一个小小据点。',

      // Accessibility labels
      'a11y.skipToContent': '跳到主要内容',
      'a11y.homeLink': '返回 EpochTX 首页',
      'a11y.mainNav': '主导航',
      'a11y.socialLinks': '社交与联系方式',
      'a11y.switchToEn': '切换到英文',
      'a11y.switchToZh': '切换到中文',
      'a11y.langToggle': '切换显示语言',
      'a11y.avatarAlt': 'EpochTX 地球小猫头像',
      'a11y.openExternal': '在新标签页打开',
      'a11y.closeDialog': '关闭弹窗',
      'a11y.mobileMenu': '展开导航菜单',
      'a11y.contactLink': '联系 EpochTX',

      // Navigation
      'nav.home': '主页',
      'nav.projects': '项目',
      'nav.tools': '工具',
      'nav.life': '生活',
      'nav.about': '关于',
      'nav.contact': '联系',
      'nav.menuProjects': '项目与工具',
      'nav.allProjects': '全部项目',
      'nav.toolDirectory': '工具目录',

      // Footer
      'footer.text': 'EpochTX · 写点代码，保持好奇。',
      'footer.top': '回到顶部',
      'footer.builtWith': '静态构建 · 保持轻量',
      'footer.emailLabel': '邮箱',
      'footer.githubLabel': 'GitHub',

      // Common actions
      'actions.open': '打开',
      'actions.openLive': '在线访问',
      'actions.viewSource': '查看源码',
      'actions.viewNpm': 'npm 包',
      'actions.viewAll': '查看全部',
      'actions.backHome': '返回首页',
      'actions.copy': '复制',
      'actions.copied': '已复制',
      'actions.copyFailed': '复制失败',
      'actions.close': '关闭',
      'actions.refresh': '刷新',
      'actions.clear': '清空',
      'actions.reset': '重置',

      // Page titles & meta descriptions
      'meta.home.title': 'EpochTX · 写点代码，保持好奇',
      'meta.home.description': 'EpochTX 的个人主页，收录实用 Web 工具、AI 工作流与开源项目，以及屏幕之外的生活记录。',
      'meta.projects.title': '项目目录 | EpochTX',
      'meta.projects.description': 'EpochTX 的公开项目与开源作品目录：观天天气、NET SIGHT IP 查询、SkillBench、ChatGPT Exporter、Internet Chaos Simulator 等。',
      'meta.tools.title': '实用工具箱 | EpochTX',
      'meta.tools.description': 'EpochTX 维护的在线工具与浏览器实用组件，包括观天多源天气、NET SIGHT IP 查询、幸运抽签站与弱网实验室。',
      'meta.life.title': '生活切片 | EpochTX',
      'meta.life.description': '屏幕之外的日常风景与生活相册，慢慢记录值得留下的瞬间。',
      'meta.ip.title': 'NET SIGHT · IP 查询 | EpochTX',
      'meta.ip.description': '同页对比本地直连 IP 与公网出口 IP，支持域名 DNS 解析、ASN 归属与 OpenStreetMap 地理位置定位。',
      'meta.draw.title': '幸运抽签站 | EpochTX',
      'meta.draw.description': '支持列表抽签、数字范围、是/否与权重概率的在线随机抽签工具，带本地历史记录与快捷键。',
      'meta.notFound.title': '404 · 页面未找到 | EpochTX',
      'meta.notFound.description': '你访问的页面不存在或已迁移，可以从这里返回 EpochTX 首页、项目目录或工具箱。',

      // Homepage
      'home.profile.tagline': '写点代码，保持好奇。',
      'home.profile.cta': '看看我的项目',
      'home.profile.status': '保持好奇，慢慢来。',
      'home.profile.toolbox': '工具箱',
      'home.profile.foot': '互联网里的一个小小据点。',

      'home.tab.tablistAria': '主页内容切换',
      'home.tab.home': '主页',
      'home.tab.projects': '项目与工具',
      'home.tab.experience': '历程',
      'home.tab.life': 'Life · 生活',
      'home.tab.about': '关于',

      'home.about.eyebrow': '关于我',
      'home.about.hello': '你好，我是 EpochTX。',
      'home.about.intro': '我关注 AI 工作流与现代 Web，常用 TypeScript、JavaScript、Node.js、React 与 Python，把日常遇到的小问题做成顺手的工具和开源项目。',
      'home.about.intro2': '从并排看天气的观天，到对比本地与出口网络的 NET SIGHT，再到浏览器实验与脚本，这里收着我做过的东西，也给屏幕之外的生活留了一个角落。',
      'home.about.note': '有想法、建议，或者只是想打个招呼，都欢迎来信。',
      'home.about.noteCta': '发封邮件',

      'home.featured.eyebrow': '项目精选',
      'home.featured.title': '一些做出来、也一直在用的东西。',
      'home.featured.all': '全部项目',
      'home.featured.moreLabel': '更多开源项目',

      'home.focus.eyebrow': '技术与探索',
      'home.focus.title': '常用技术栈与关注方向',
      'home.focus.techLabel': '技术栈',
      'home.focus.item.ai': 'AI 工作流',
      'home.focus.item.web': '现代 Web',
      'home.focus.item.tools': '日常实用工具',
      'home.focus.item.curiosity': '开源与浏览器实验',

      'home.now.eyebrow': '最近在做',
      'home.now.title': '一点点打磨。',
      'home.now.desc': '持续整理这个小站，迭代日常工具，也在 GitHub 上维护 AI Agent、浏览器脚本与网络实验项目。',
      'home.now.ctaProjects': '浏览全部项目',
      'home.now.ctaTools': '打开工具箱',
      'home.now.ctaLife': '看看生活相册',

      'home.journey.eyebrow': '历程',
      'home.journey.title': '想法，一步步落地。',
      'home.journey.desc': '记录这个小站、实用工具与开源实验的来路。',

      'home.life.eyebrow': '屏幕之外 · LIFE',
      'home.life.title': '生活的一小片。',
      'home.life.desc': '留住普通日子里的风景，也记录值得记住的瞬间。',
      'home.life.openFull': '打开独立相册',
      'home.life.empty': '照片还在路上，慢慢添。',
      'home.life.placeholder': '待添加照片',

      'home.contact.eyebrow': '联系与链接',
      'home.contact.title': '一个想法，或一句问候。',
      'home.contact.desc': '可以通过邮件、GitHub 或常用社交主页找到我。',

      // Projects page
      'projects.eyebrow': '项目与开源',
      'projects.title': '一些实用、有趣的小东西。',
      'projects.desc': '收录本站自建工具与 GitHub 公开仓库，覆盖 Web 应用、AI 工作流、实用工具与自动化脚本。',
      'projects.filter.aria': '按分类筛选项目',
      'projects.filter.all': '全部',
      'projects.filter.web': 'Web 应用',
      'projects.filter.ai': 'AI 工具',
      'projects.filter.tool': '内置工具',
      'projects.filter.opensource': '开源与规则',
      'projects.countTemplate': '共 {count} 个项目',
      'projects.empty': '当前分类下暂无项目。',
      'projects.badge.featured': '精选',
      'projects.badge.builtin': '站内工具',
      'projects.badge.live': '在线可用',
      'projects.cta.open': '打开项目',
      'projects.cta.source': 'GitHub 源码',
      'projects.cta.npm': 'npm',

      // Tools page
      'tools.eyebrow': '工具箱',
      'tools.title': '随手打开就能用的小工具。',
      'tools.desc': '面向日常查询、快速决策、弱网测试与个人效率的轻量工具合集，无需注册，打开即用。',
      'tools.builtin.eyebrow': '站内直达',
      'tools.builtin.title': '内置网页工具',
      'tools.builtin.desc': '直接运行在 epochtxhub.com 内的工具页面，本地响应、轻量无干扰。',
      'tools.external.eyebrow': '在线与脚本',
      'tools.external.title': '独立站点与实用组件',
      'tools.external.desc': '独立部署的 Web 应用、浏览器油猴脚本以及跨平台网络分流规则。',
      'tools.badge.builtin': '站内内置',
      'tools.badge.web': '在线 Web',
      'tools.badge.userscript': '浏览器脚本',
      'tools.badge.rules': '分流规则',
      'tools.cta.launch': '立即使用',
      'tools.cta.repo': '查看仓库',
      'tools.cta.allProjects': '查看完整项目目录',

      // Life album & lightbox
      'life.eyebrow': '生活切片',
      'life.title': '屏幕之外，生活的一小片。',
      'life.desc': '把日常里值得停下来多看一眼的风景与片刻，慢慢收进这里。',
      'life.empty.title': '照片还在路上。',
      'life.empty.desc': '先留一片空白，给往后的风景与日常，慢慢添满。',
      'life.empty.slot': '待添加照片',
      'life.countTemplate': '共 {count} 张照片',
      'life.defaultCaption': '生活瞬间',
      'life.viewPhotoPrefix': '查看大图：',
      'life.unavailable': '照片暂时无法显示',
      'life.lightbox.aria': '照片大图预览',
      'life.lightbox.close': '关闭预览',
      'life.lightbox.prev': '上一张',
      'life.lightbox.next': '下一张',
      'life.lightbox.hint': '按 Esc 关闭，左右方向键切换',

      // IP Lookup tool (NET SIGHT)
      'ip.eyebrow': 'NET SIGHT / 网络诊断',
      'ip.title': '本地与出口 IP 查询',
      'ip.desc': '同页对比本地直连 IP 与公网出口 IP，支持自定义 IP 或域名 DNS 解析、ASN 归属与地图定位。',
      'ip.query.title': '自定义查询',
      'ip.query.subtitle': '支持 IPv4 / IPv6 地址或域名（留空将刷新当前出口 IP）',
      'ip.query.inputLabel': '输入 IP 地址或域名',
      'ip.query.placeholder': '输入 IP 或域名（如 1.1.1.1 / epochtxhub.com），留空刷新出口 IP',
      'ip.query.submit': '查询',
      'ip.query.refreshAll': '刷新全部',
      'ip.query.clear': '清空',
      'ip.query.summary': '自定义查询结果',
      'ip.query.mapTitle': '查询结果地理位置地图',
      'ip.query.copyIp': '复制 IP',

      'ip.local.title': '本地 / 直连 IP',
      'ip.local.meta': '直连检测（my.ip.cn 及备用接口）',
      'ip.local.mapTitle': '本地直连 IP 地理位置地图',
      'ip.local.waitingNote': '正在等待本地直连 IP 接口返回...',

      'ip.exit.title': '公网出口 IP',
      'ip.exit.meta': '当前实际出站公网地址',
      'ip.exit.mapTitle': '公网出口 IP 地理位置地图',
      'ip.exit.waitingNote': '正在识别当前公网出口位置...',

      'ip.field.status': '状态',
      'ip.field.ip': 'IP 地址',
      'ip.field.localIp': '本地 IP',
      'ip.field.country': '国家 / 地区',
      'ip.field.region': '省 / 州',
      'ip.field.city': '城市',
      'ip.field.isp': '运营商 (ISP)',
      'ip.field.org': '所属组织',
      'ip.field.asn': 'ASN',
      'ip.field.route': '路由网段',
      'ip.field.timezone': '时区',
      'ip.field.risk': '代理 / 风险特征',
      'ip.field.coords': '经纬度坐标',
      'ip.field.source': '数据接口',
      'ip.field.raw': '原始返回',
      'ip.field.note': '说明',
      'ip.field.domain': '查询域名',
      'ip.field.resolvedIp': 'DNS 解析 IP',

      'ip.status.ready': '准备就绪，可以输入 IP 或域名开始查询。',
      'ip.status.detecting': '正在检测...',
      'ip.status.querying': '查询中...',
      'ip.status.waiting': '等待查询',
      'ip.status.fetchingLocal': '正在调用本地直连 IP 接口...',
      'ip.status.fetchingExit': '正在识别当前公网出口 IP...',
      'ip.status.refreshingExit': '正在刷新当前出口 IP...',
      'ip.status.queryingTarget': '正在查询 {target}...',
      'ip.status.localReturned': '本地直连接口返回：{ip}',
      'ip.status.updated': 'IP 信息已更新，你也可以输入任意 IP 或域名继续查询。',
      'ip.status.customDone': '自定义查询完成，结果与地图已更新。',
      'ip.status.exitRefreshed': '当前出口 IP 已刷新。',
      'ip.status.dnsResolving': '正在通过 DoH 解析域名 {domain}...',
      'ip.status.dnsResolved': '域名 {domain} 已解析为 {ip}，正在获取详情...',
      'ip.status.cleared': '已清空查询内容。',

      'ip.note.localLocated': '本地 / 直连 IP：{ip}（来源：{source}），地图已按公网坐标定位。',
      'ip.note.localPartial': '本地 / 直连 IP：{ip}，详情接口暂时不可用。',
      'ip.note.localFailed': '本地 IP 接口请求失败，请检查当前网络分流规则或接口可用性。',
      'ip.note.partialDetails': '已获取 IP，但地理位置与 ASN 详情接口暂时不可用。',
      'ip.note.exitLocated': '出口公网 IP：{ip}，地图已按当前出口位置定位。',

      'ip.risk.clean': '未发现明显代理特征',
      'ip.risk.proxy': '检测到代理 / VPN / Tor 特征',
      'ip.risk.datacenter': '数据中心 / 托管机房 IP',
      'ip.risk.unknown': '暂无风险评估',

      'ip.error.localUnavailable': '本地 IP 接口暂不可用',
      'ip.error.exitFailed': '出口 IP 查询失败：{reason}',
      'ip.error.lookupFailed': '查询失败：{reason}',
      'ip.error.failedBadge': '查询失败',
      'ip.error.networkUnavailable': '网络暂不可用',
      'ip.error.requestFailed': '网络请求失败',
      'ip.error.invalidTarget': '请输入有效的 IP 地址或域名。',
      'ip.error.dnsFailed': '域名 DNS 解析未返回 A / AAAA 记录。',
      'ip.error.timeout': '接口响应超时',

      // Lucky Draw tool (幸运抽签站)
      'draw.eyebrow': '幸运抽签 / 决策实验室',
      'draw.title': '幸运抽签站',
      'draw.desc': '支持列表抽签、数字范围、是 / 否与权重概率，所有数据仅保留在浏览器本地。',

      'draw.modes.aria': '选择抽签模式',
      'draw.mode.list': '列表抽签',
      'draw.mode.number': '数字范围',
      'draw.mode.yesno': '是 / 否',
      'draw.mode.weight': '权重抽签',

      'draw.list.label': '候选列表（每行一个选项，也支持逗号或顿号分隔）',
      'draw.list.placeholder': '每行输入一个候选选项...',
      'draw.list.dedupe': '自动去重',
      'draw.list.presetsLabel': '快速模板',
      'draw.list.defaultItems': '火锅\n烤肉\n汉堡\n拉面\n便利店饭团\n麻辣烫',
      'draw.preset.activities.label': '事项模板',
      'draw.preset.activities.items': '写代码|整理桌面|复盘项目|出门散步|看一集番|泡杯茶休息',
      'draw.preset.food.label': '吃饭模板',
      'draw.preset.food.items': '火锅|烧烤|米线|麻辣烫|汉堡|便利店',
      'draw.preset.weekend.label': '周末模板',
      'draw.preset.weekend.items': '逛公园|喝咖啡|看电影|宅家读书|扫街拍照|补个午觉',

      'draw.number.label': '设定整数范围',
      'draw.number.minLabel': '最小值',
      'draw.number.maxLabel': '最大值',
      'draw.number.minPlaceholder': '最小值',
      'draw.number.maxPlaceholder': '最大值',
      'draw.number.hint': '将在闭区间 [最小值, 最大值] 内等概率抽取一个整数。',

      'draw.yesno.label': '快速决策候选',
      'draw.yesno.desc': '拿不定主意的时候，交给一次简单的随机决定。',
      'draw.yesno.yes': '是',
      'draw.yesno.no': '否',
      'draw.yesno.maybe': '再想想',

      'draw.weight.label': '权重列表（格式：选项 | 权重）',
      'draw.weight.hint': '权重数值越大，被抽中的概率越高；支持 | 或 : 分隔。',
      'draw.weight.placeholder': '例如：高优先级任务 | 5',
      'draw.weight.defaultItems': '高优先级任务 | 5\n普通任务 | 2\n休息五分钟 | 1',
      'draw.weight.fallbackA': '选项 A',
      'draw.weight.fallbackB': '选项 B',

      'draw.action.start': '开始抽签',
      'draw.action.rolling': '抽取中...',
      'draw.action.reset': '重置',
      'draw.action.copy': '复制结果',
      'draw.action.copied': '已复制',
      'draw.action.copyFailed': '复制失败',
      'draw.action.clearHistory': '清空历史',

      'draw.stage.ready': '准备开始',
      'draw.stage.ariaLive': '抽签结果展示区',
      'draw.stats.total': '累计抽签',
      'draw.stats.unique': '不同结果',
      'draw.history.title': '最近记录',
      'draw.history.empty': '暂无抽签历史',

      'draw.error.emptyList': '请先填写至少一个选项',
      'draw.error.invalidRange': '请输入有效的数字范围',
      'draw.error.emptyWeights': '请按「选项 | 权重」格式填写至少一项',
      'draw.error.noResultToCopy': '还没有可复制的抽签结果',

      'draw.shortcuts.title': '快捷键',
      'draw.shortcuts.draw': '空格 / Ctrl+Enter 开始抽签',
      'draw.shortcuts.reset': 'R 重置结果',
      'draw.shortcuts.copy': 'C 复制结果',
      'draw.shortcuts.hint': '提示：在输入框外按空格键可快速抽签。',

      // 404 Page
      'notFound.eyebrow': '404 / NOT FOUND',
      'notFound.code': '404',
      'notFound.title': '这页走丢了',
      'notFound.desc': '你访问的地址不存在，或者旧链接已经迁移。可以从下面回到首页，或直接打开项目与工具。',
      'notFound.ctaHome': '返回首页',
      'notFound.ctaProjects': '项目目录',
      'notFound.ctaTools': '工具箱',
      'notFound.ctaIp': 'IP 查询',

      // Theme & enhanced tool controls
      'a11y.themeToDark': '切换到深色玻璃主题',
      'a11y.themeToLight': '切换到浅色晴空主题',
      'a11y.themeToggle': '切换深浅外观主题',
      'ip.compare.directMatch': '直连与出口 IP 一致（未检测到分流代理）',
      'ip.compare.proxied': '直连与出口 IP 不同（已走代理或分流出口）',
      'ip.compare.pending': '正在对比直连与出口网络...',
      'ip.map.openOsm': '在 OpenStreetMap 中打开',
      'ip.quick.label': '快速示例',
      'ip.field.version': '协议版本',
      'ip.field.hostname': '反向解析',
      'ip.action.copyJson': '复制摘要',
      'draw.list.noRepeat': '不重复抽取',
      'draw.list.resetPool': '重置剩余池',
      'draw.list.remaining': '剩余 {count} 项',
      'draw.batch.label': '单次抽取数',
      'draw.weight.preview': '概率分布预览',
      'draw.weight.invalid': '无效权重已按 1 计算',
      'draw.stats.pool': '候选数',
      'draw.error.poolExhausted': '候选池已抽完，点击「重置剩余池」继续'
    },

    en: {
      // Site & common
      'site.brand': 'EpochTX',
      'site.subtitle': 'Personal site',
      'site.tagline': 'Code a little. Stay curious.',
      'site.status': 'Stay curious. Take it steady.',
      'site.footNote': 'A small corner of the internet.',

      // Accessibility labels
      'a11y.skipToContent': 'Skip to main content',
      'a11y.homeLink': 'Back to EpochTX homepage',
      'a11y.mainNav': 'Main navigation',
      'a11y.socialLinks': 'Social and contact links',
      'a11y.switchToEn': 'Switch to English',
      'a11y.switchToZh': 'Switch to Chinese',
      'a11y.langToggle': 'Switch display language',
      'a11y.avatarAlt': 'EpochTX globe cat avatar',
      'a11y.openExternal': 'Opens in a new tab',
      'a11y.closeDialog': 'Close dialog',
      'a11y.mobileMenu': 'Toggle navigation menu',
      'a11y.contactLink': 'Contact EpochTX',

      // Navigation
      'nav.home': 'Home',
      'nav.projects': 'Projects',
      'nav.tools': 'Tools',
      'nav.life': 'Life',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.menuProjects': 'Projects & tools',
      'nav.allProjects': 'All projects',
      'nav.toolDirectory': 'Tool directory',

      // Footer
      'footer.text': 'EpochTX · Code a little. Stay curious.',
      'footer.top': 'Back to top',
      'footer.builtWith': 'Static & lightweight',
      'footer.emailLabel': 'Email',
      'footer.githubLabel': 'GitHub',

      // Common actions
      'actions.open': 'Open',
      'actions.openLive': 'Open live',
      'actions.viewSource': 'Source code',
      'actions.viewNpm': 'npm package',
      'actions.viewAll': 'View all',
      'actions.backHome': 'Back to home',
      'actions.copy': 'Copy',
      'actions.copied': 'Copied',
      'actions.copyFailed': 'Copy failed',
      'actions.close': 'Close',
      'actions.refresh': 'Refresh',
      'actions.clear': 'Clear',
      'actions.reset': 'Reset',

      // Page titles & meta descriptions
      'meta.home.title': 'EpochTX · Code a little. Stay curious.',
      'meta.home.description': 'Personal website of EpochTX featuring practical web tools, AI workflow & open-source projects, and quiet moments beyond the screen.',
      'meta.projects.title': 'Projects | EpochTX',
      'meta.projects.description': 'Directory of public projects and open-source work by EpochTX, including Guantian, NET SIGHT, SkillBench, ChatGPT Exporter, and Internet Chaos Simulator.',
      'meta.tools.title': 'Tools | EpochTX',
      'meta.tools.description': 'Practical browser tools and utilities by EpochTX: Guantian weather comparison, NET SIGHT IP lookup, Lucky Draw, and web resilience labs.',
      'meta.life.title': 'Life | EpochTX',
      'meta.life.description': 'Everyday scenes and a quiet photo album beyond the screen, filled a little at a time.',
      'meta.ip.title': 'NET SIGHT · IP Lookup | EpochTX',
      'meta.ip.description': 'Compare your local direct IP and public exit IP side by side, with domain DNS lookup, ASN details, and OpenStreetMap geolocation.',
      'meta.draw.title': 'Lucky Draw | EpochTX',
      'meta.draw.description': 'Lightweight randomizer supporting list picks, number ranges, yes/no, and weighted probabilities with local history and keyboard shortcuts.',
      'meta.notFound.title': '404 · Page Not Found | EpochTX',
      'meta.notFound.description': 'The page you are looking for does not exist or has moved. Return to the EpochTX homepage, projects, or tools.',

      // Homepage
      'home.profile.tagline': 'Code a little. Stay curious.',
      'home.profile.cta': 'Explore projects',
      'home.profile.status': 'Stay curious. Take it steady.',
      'home.profile.toolbox': 'Toolbox',
      'home.profile.foot': 'A small corner of the internet.',

      'home.tab.tablistAria': 'Homepage sections',
      'home.tab.home': 'Home',
      'home.tab.projects': 'Projects',
      'home.tab.experience': 'Journey',
      'home.tab.life': 'Life',
      'home.tab.about': 'About',

      'home.about.eyebrow': 'ABOUT',
      'home.about.hello': "Hi, I'm EpochTX.",
      'home.about.intro': 'I explore AI workflows and the modern web with TypeScript, JavaScript, Node.js, React, and Python — turning everyday questions into practical tools and open-source projects.',
      'home.about.intro2': 'From comparing weather forecasts in Guantian to checking networks in NET SIGHT, this is where I keep the things I build, with a quiet corner left for life beyond the screen.',
      'home.about.note': 'Have an idea, a suggestion, or just want to say hello? Feel free to reach out.',
      'home.about.noteCta': 'Send an email',

      'home.featured.eyebrow': 'FEATURED WORK',
      'home.featured.title': 'Small tools and projects I actually use.',
      'home.featured.all': 'View all projects',
      'home.featured.moreLabel': 'More on GitHub',

      'home.focus.eyebrow': 'STACK & FOCUS',
      'home.focus.title': 'What I build with and explore',
      'home.focus.techLabel': 'Tech stack',
      'home.focus.item.ai': 'AI Workflow',
      'home.focus.item.web': 'Modern Web',
      'home.focus.item.tools': 'Everyday Tools',
      'home.focus.item.curiosity': 'Open Source & Web Labs',

      'home.now.eyebrow': 'CURRENTLY',
      'home.now.title': 'Refining, step by step.',
      'home.now.desc': 'Tending this site, polishing everyday tools, and maintaining open-source AI agent utilities, browser scripts, and web experiments on GitHub.',
      'home.now.ctaProjects': 'Browse projects',
      'home.now.ctaTools': 'Open toolbox',
      'home.now.ctaLife': 'Visit life album',

      'home.journey.eyebrow': 'THE JOURNEY',
      'home.journey.title': 'Ideas, one step at a time.',
      'home.journey.desc': 'A brief record of the site, tools, and open-source experiments along the way.',

      'home.life.eyebrow': 'BEYOND THE SCREEN',
      'home.life.title': 'A little life beyond the screen.',
      'home.life.desc': 'Scenes from ordinary days, and quiet moments worth keeping.',
      'home.life.openFull': 'Open full album',
      'home.life.empty': 'Photos are on their way, a little at a time.',
      'home.life.placeholder': 'A moment to come',

      'home.contact.eyebrow': 'CONTACT & LINKS',
      'home.contact.title': 'An idea, or a simple hello.',
      'home.contact.desc': 'Find me by email, on GitHub, or across the links below.',

      // Projects page
      'projects.eyebrow': 'PROJECTS & OPEN SOURCE',
      'projects.title': 'Small things, made useful.',
      'projects.desc': 'A directory of built-in tools and public GitHub repositories spanning web apps, AI workflows, utilities, and automation.',
      'projects.filter.aria': 'Filter projects by category',
      'projects.filter.all': 'All',
      'projects.filter.web': 'Web Apps',
      'projects.filter.ai': 'AI Tools',
      'projects.filter.tool': 'Built-in Tools',
      'projects.filter.opensource': 'Open Source & Rules',
      'projects.countTemplate': '{count} projects',
      'projects.empty': 'No projects match this category yet.',
      'projects.badge.featured': 'Featured',
      'projects.badge.builtin': 'Built-in',
      'projects.badge.live': 'Live',
      'projects.cta.open': 'Open project',
      'projects.cta.source': 'GitHub Repo',
      'projects.cta.npm': 'npm',

      // Tools page
      'tools.eyebrow': 'TOOLBOX',
      'tools.title': 'Practical tools, ready when you need them.',
      'tools.desc': 'Lightweight utilities for network checks, everyday choices, resilience testing, and browser workflows — no sign-up required.',
      'tools.builtin.eyebrow': 'ON THIS SITE',
      'tools.builtin.title': 'Built-in web tools',
      'tools.builtin.desc': 'Fast, self-contained utilities hosted right here on epochtxhub.com.',
      'tools.external.eyebrow': 'WEB APPS & UTILITIES',
      'tools.external.title': 'Hosted apps, scripts & rulesets',
      'tools.external.desc': 'Standalone web labs, browser userscripts, and maintained cross-platform routing rules.',
      'tools.badge.builtin': 'Built-in',
      'tools.badge.web': 'Web App',
      'tools.badge.userscript': 'Userscript',
      'tools.badge.rules': 'Rulesets',
      'tools.cta.launch': 'Open tool',
      'tools.cta.repo': 'View repo',
      'tools.cta.allProjects': 'See all projects',

      // Life album & lightbox
      'life.eyebrow': 'LIFE',
      'life.title': 'A little life beyond the screen.',
      'life.desc': 'A quiet space for everyday scenes and small moments worth keeping.',
      'life.empty.title': 'Photographs to come.',
      'life.empty.desc': 'A quiet space for everyday scenes, to fill slowly over time.',
      'life.empty.slot': 'A moment to come',
      'life.countTemplate': '{count} photos',
      'life.defaultCaption': 'A little moment',
      'life.viewPhotoPrefix': 'View photo: ',
      'life.unavailable': 'Photo unavailable',
      'life.lightbox.aria': 'Photo lightbox',
      'life.lightbox.close': 'Close preview',
      'life.lightbox.prev': 'Previous photo',
      'life.lightbox.next': 'Next photo',
      'life.lightbox.hint': 'Press Esc to close, arrow keys to navigate',

      // IP Lookup tool (NET SIGHT)
      'ip.eyebrow': 'NET SIGHT / NETWORK DIAGNOSTICS',
      'ip.title': 'Local & Exit IP Lookup',
      'ip.desc': 'Compare your local direct IP and public exit IP side by side, with custom IP or domain DNS lookups, ASN details, and maps.',
      'ip.query.title': 'Custom Lookup',
      'ip.query.subtitle': 'Accepts an IPv4 / IPv6 address or domain name (leave blank to refresh your exit IP)',
      'ip.query.inputLabel': 'IP address or domain name',
      'ip.query.placeholder': 'Enter an IP or domain (e.g. 1.1.1.1 / epochtxhub.com), or leave blank for exit IP',
      'ip.query.submit': 'Look up',
      'ip.query.refreshAll': 'Refresh all',
      'ip.query.clear': 'Clear',
      'ip.query.summary': 'Custom lookup results',
      'ip.query.mapTitle': 'Custom lookup location map',
      'ip.query.copyIp': 'Copy IP',

      'ip.local.title': 'Local / Direct IP',
      'ip.local.meta': 'Direct check (my.ip.cn with fallbacks)',
      'ip.local.mapTitle': 'Local direct IP location map',
      'ip.local.waitingNote': 'Waiting for the local direct IP service...',

      'ip.exit.title': 'Public Exit IP',
      'ip.exit.meta': 'Current outbound internet address',
      'ip.exit.mapTitle': 'Public exit IP location map',
      'ip.exit.waitingNote': 'Detecting your current public exit location...',

      'ip.field.status': 'Status',
      'ip.field.ip': 'IP Address',
      'ip.field.localIp': 'Local IP',
      'ip.field.country': 'Country / Region',
      'ip.field.region': 'State / Province',
      'ip.field.city': 'City',
      'ip.field.isp': 'ISP',
      'ip.field.org': 'Organization',
      'ip.field.asn': 'ASN',
      'ip.field.route': 'Route',
      'ip.field.timezone': 'Time Zone',
      'ip.field.risk': 'Proxy / Risk',
      'ip.field.coords': 'Coordinates',
      'ip.field.source': 'Source',
      'ip.field.raw': 'Raw Response',
      'ip.field.note': 'Details',
      'ip.field.domain': 'Domain',
      'ip.field.resolvedIp': 'Resolved IP',

      'ip.status.ready': 'Ready. Enter an IP address or domain to look up.',
      'ip.status.detecting': 'Detecting...',
      'ip.status.querying': 'Looking up...',
      'ip.status.waiting': 'Waiting for a query',
      'ip.status.fetchingLocal': 'Contacting local direct IP service...',
      'ip.status.fetchingExit': 'Identifying public exit IP...',
      'ip.status.refreshingExit': 'Refreshing current exit IP...',
      'ip.status.queryingTarget': 'Looking up {target}...',
      'ip.status.localReturned': 'Local IP service returned: {ip}',
      'ip.status.updated': 'IP details updated. You can also look up any IP or domain.',
      'ip.status.customDone': 'Custom lookup complete. Details and map updated.',
      'ip.status.exitRefreshed': 'Current exit IP refreshed.',
      'ip.status.dnsResolving': 'Resolving {domain} via DoH...',
      'ip.status.dnsResolved': 'Resolved {domain} to {ip}, fetching IP details...',
      'ip.status.cleared': 'Query cleared.',

      'ip.note.localLocated': 'Local / direct IP: {ip} (via {source}). Map centered on the returned public coordinates.',
      'ip.note.localPartial': 'Local / direct IP: {ip}; detailed geolocation is temporarily unavailable.',
      'ip.note.localFailed': 'Local IP request failed. Check your routing rules or service availability.',
      'ip.note.partialDetails': 'IP returned, but geolocation and ASN details are temporarily unavailable.',
      'ip.note.exitLocated': 'Public exit IP: {ip}. Map centered on your current exit location.',

      'ip.risk.clean': 'No obvious proxy indicators',
      'ip.risk.proxy': 'Proxy / VPN / Tor indicators detected',
      'ip.risk.datacenter': 'Datacenter / hosting IP',
      'ip.risk.unknown': 'No risk data available',

      'ip.error.localUnavailable': 'Local IP service unavailable',
      'ip.error.exitFailed': 'Exit IP lookup failed: {reason}',
      'ip.error.lookupFailed': 'Lookup failed: {reason}',
      'ip.error.failedBadge': 'Lookup failed',
      'ip.error.networkUnavailable': 'Network unavailable',
      'ip.error.requestFailed': 'Network request failed',
      'ip.error.invalidTarget': 'Please enter a valid IP address or domain name.',
      'ip.error.dnsFailed': 'No A or AAAA DNS records found for this domain.',
      'ip.error.timeout': 'Request timed out',

      // Lucky Draw tool
      'draw.eyebrow': 'LUCKY DRAW / DECISION LAB',
      'draw.title': 'Lucky Draw',
      'draw.desc': 'Lists, number ranges, yes/no, and weighted probability draws — stored strictly in your browser.',

      'draw.modes.aria': 'Choose draw mode',
      'draw.mode.list': 'From a list',
      'draw.mode.number': 'Number range',
      'draw.mode.yesno': 'Yes / No',
      'draw.mode.weight': 'Weighted draw',

      'draw.list.label': 'Options (one per line, or separated by commas)',
      'draw.list.placeholder': 'Enter one option per line...',
      'draw.list.dedupe': 'Remove duplicates',
      'draw.list.presetsLabel': 'Quick presets',
      'draw.list.defaultItems': 'Hot pot\nBBQ\nBurgers\nRamen\nRice balls\nSpicy soup',
      'draw.preset.activities.label': 'Activities',
      'draw.preset.activities.items': 'Write code|Tidy the desk|Review a project|Take a walk|Watch an episode|Make some tea',
      'draw.preset.food.label': 'Food ideas',
      'draw.preset.food.items': 'Hot pot|BBQ|Noodles|Spicy soup|Burgers|Convenience store',
      'draw.preset.weekend.label': 'Weekend',
      'draw.preset.weekend.items': 'Walk in the park|Grab coffee|Watch a film|Read at home|Take photos|Afternoon nap',

      'draw.number.label': 'Integer range',
      'draw.number.minLabel': 'Minimum',
      'draw.number.maxLabel': 'Maximum',
      'draw.number.minPlaceholder': 'Min',
      'draw.number.maxPlaceholder': 'Max',
      'draw.number.hint': 'Draws a uniformly random integer between minimum and maximum (inclusive).',

      'draw.yesno.label': 'Quick choices',
      'draw.yesno.desc': 'When you just need a light nudge on a small decision.',
      'draw.yesno.yes': 'Yes',
      'draw.yesno.no': 'No',
      'draw.yesno.maybe': 'Think again',

      'draw.weight.label': 'Weighted options (format: option | weight)',
      'draw.weight.hint': 'Higher weights increase draw probability. Separate with | or :.',
      'draw.weight.placeholder': 'e.g. High-priority task | 5',
      'draw.weight.defaultItems': 'High-priority task | 5\nRegular task | 2\nFive-minute break | 1',
      'draw.weight.fallbackA': 'Option A',
      'draw.weight.fallbackB': 'Option B',

      'draw.action.start': 'Start draw',
      'draw.action.rolling': 'Drawing...',
      'draw.action.reset': 'Reset',
      'draw.action.copy': 'Copy result',
      'draw.action.copied': 'Copied',
      'draw.action.copyFailed': 'Copy failed',
      'draw.action.clearHistory': 'Clear history',

      'draw.stage.ready': 'Ready when you are',
      'draw.stage.ariaLive': 'Draw result display',
      'draw.stats.total': 'Total draws',
      'draw.stats.unique': 'Unique results',
      'draw.history.title': 'Recent results',
      'draw.history.empty': 'No history yet',

      'draw.error.emptyList': 'Add at least one option first',
      'draw.error.invalidRange': 'Enter a valid number range',
      'draw.error.emptyWeights': 'Add at least one option in "option | weight" format',
      'draw.error.noResultToCopy': 'Nothing to copy yet',

      'draw.shortcuts.title': 'Shortcuts',
      'draw.shortcuts.draw': 'Space / Ctrl+Enter to draw',
      'draw.shortcuts.reset': 'R to reset',
      'draw.shortcuts.copy': 'C to copy result',
      'draw.shortcuts.hint': 'Tip: Press Space outside text fields to draw quickly.',

      // 404 Page
      'notFound.eyebrow': '404 / NOT FOUND',
      'notFound.code': '404',
      'notFound.title': 'This page wandered off',
      'notFound.desc': 'The link does not exist or has moved elsewhere. Head back home or jump straight into projects and tools.',
      'notFound.ctaHome': 'Back to home',
      'notFound.ctaProjects': 'Projects',
      'notFound.ctaTools': 'Toolbox',
      'notFound.ctaIp': 'IP Lookup',

      // Theme & enhanced tool controls
      'a11y.themeToDark': 'Switch to dark glass theme',
      'a11y.themeToLight': 'Switch to light sky-mint theme',
      'a11y.themeToggle': 'Toggle light or dark theme',
      'ip.compare.directMatch': 'Direct and exit IPs match (no split routing detected)',
      'ip.compare.proxied': 'Direct and exit IPs differ (proxy or split routing active)',
      'ip.compare.pending': 'Comparing direct and exit routes...',
      'ip.map.openOsm': 'Open in OpenStreetMap',
      'ip.quick.label': 'Quick try',
      'ip.field.version': 'Protocol',
      'ip.field.hostname': 'Hostname',
      'ip.action.copyJson': 'Copy summary',
      'draw.list.noRepeat': 'No repeats',
      'draw.list.resetPool': 'Reset pool',
      'draw.list.remaining': '{count} left',
      'draw.batch.label': 'Draw count',
      'draw.weight.preview': 'Probability preview',
      'draw.weight.invalid': 'Invalid weights default to 1',
      'draw.stats.pool': 'Pool size',
      'draw.error.poolExhausted': 'Pool exhausted — reset pool to draw again'
    }
  };

  window.EPOCHTX_DATA = {
    site,
    nav,
    homeTabs,
    projects,
    journey,
    i18n
  };
})();
