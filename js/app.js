/* ============================================================
   郝馨雨 · Sylvia — 求职个人主页
   i18n 双语切换 + 移动端导航 + 滚动高亮 + 浮现动画
   ============================================================ */
(function () {
  'use strict';

  /* ---------- i18n 词典 ---------- */
  var I18N = {
    zh: {
      'meta.title': '郝馨雨 · Sylvia｜AI 产品方向求职主页',
      'a11y.skip': '跳到主要内容',
      'nav.brand': '郝馨雨 · Sylvia',
      'nav.about': '关于我',
      'nav.experience': '经历',
      'nav.projects': '项目',
      'nav.skills': '技能',
      'nav.honors': '荣誉',
      'nav.contact': '联系',
      'nav.resume': '下载简历',

      'hero.photoAlt': '郝馨雨 Sylvia Hao 证件照',
      'hero.sticker': '✨ AI 产品',
      'hero.eyebrow': '你好，我是',
      'hero.role': 'AI 产品方向实习生',
      'hero.tagline': '英语笔译硕士在读，熟悉 AI 工具与内容产品。会写 Prompt、会搭大模型工作流、懂内容创作——把每一个需求都当成产品来打磨。',
      'hero.chip1': '女 · 26 岁 · 中共党员',
      'hero.chip2': '意向城市：北京 / 天津 / 广州 / 深圳 / 上海',
      'hero.chip3': '英语专八（良好）',
      'hero.cta1': '查看经历',
      'hero.cta2': '下载简历',

      'about.title': '关于我',
      'about.p1': '英语笔译硕士在读，多段教育及科技企业实习中积累 AI 音频（语音克隆、AI 配音、语音数据质检）、大模型工作流搭建与 Prompt 撰写的实战经验；作为教学视频制作者，日常使用剪映等剪辑工具，沉淀了对字幕与剪辑场景的用户痛点观察。具备竞品调研、跨算法团队协作与数据整理能力，期望在 AI 产品方向实习成长。',
      'about.edu': '教育',
      'about.eduV': '燕山大学 · 英语笔译硕士（研三在读）',
      'about.ba': '本科',
      'about.baV': '内蒙古财经大学 · 商务英语',
      'about.city': '意向城市',
      'about.cityV': '北京 / 天津 / 广州 / 深圳 / 上海',
      'about.ename': '英文名',
      'about.enameV': 'Sylvia · Xinyu Hao（拼音）',
      'about.lang': '语言',
      'about.langV': '英语专八（良好）· 专四（良好）· CET-4/6',

      'exp.title': '经历',
      'exp1.company': '猿辅导 · 斑马AI',
      'exp1.role': '英语教研实习生（AI 英语项目）',
      'exp1.date': '2026.03 – 2026.06',
      'exp1.p1': '依托 Minimax 完成语音克隆并批量生成标准化课程语音包，保障 AI 口语交互自然流畅。',
      'exp1.p2': '独立完成英语教学短视频全流程制作与发布，统筹全课程中英文字幕制作与校对。',
      'exp1.p3': '在制作教学短视频中沉淀剪辑工具用户洞察：剪映自动字幕断句不按意群、英文大小写与标点处理缺失，并持续关注 AI 剪辑工具迭代趋势。',
      'exp2.company': '洪恩完美',
      'exp2.role': '英语教研实习生（AI 英语项目 · FreeTalk APP）',
      'exp2.date': '2025.09 – 2026.01',
      'exp2.p1': '基于 FreeTalk E-S-A 流程搭建大模型自动出题工作流，撰写提示词控制大模型稳定出题并全程监控出题质量。',
      'exp2.p2': '负责多场景软件版本内测，验证功能有效性与稳定性并推动问题优化；开展竞品调研，输出竞品功能、定价与可借鉴点分析。',
      'exp3.company': '五鹿教育',
      'exp3.role': 'AI 内容优化实习生（新加坡项目）',
      'exp3.date': '2024.09 – 2025.06',
      'exp3.p1': '参与 LLM 新加坡知识库优化项目，重构 500+ 条问答对的语义逻辑与事实准确性，提升 AI 回复用户满意度。',
      'exp3.p2': '与算法工程师协作，撰写模型知识盲区与逻辑谬误分析报告，为模型迭代提供输入。',
      'exp4.company': '成都学而思',
      'exp4.role': '翻译实习生',
      'exp4.date': '2025.04 – 2025.08',
      'exp4.p1': '独立完成公众号文章、课程 PPT 及合同的中英互译，累计超 10 万字。',
      'exp4.p2': '运用 AI 工具完成 8 门在线课程智能配音与英文字幕生成，视频后期制作效率提升约 30%。',
      'exp5.company': '海天瑞声 DOTS',
      'exp5.role': '英语语音标注实习生',
      'exp5.date': '2024.06 – 2024.09',
      'exp5.p1': '负责 AI 处理后英文语音数据的转写与纠错，日均处理音频 2 小时。',
      'exp5.p2': '制定语音标注质检流程，将团队标注准确率从 92% 提升至 98% 以上。',
      'exp6.company': '好未来教育集团',
      'exp6.role': '内容审核实习生',
      'exp6.date': '2024.12 – 2025.02',
      'exp6.p1': '负责海外原版儿童读物（G1-G10）内容审校与本地化适配，累计审核 200+ 本；主导「指读词」项目专项审校，建立图书主题与体裁标签体系。',
      'exp7.company': '燕山大学国际学院',
      'exp7.role': '助教',
      'exp7.date': '2023.07 – 2023.09',
      'exp7.p1': '辅助外籍教师开展英语教学，设计并开展 4 场专项辅导工作坊，班级期末测评通过率 100%。',

      'proj.title': '项目经历',
      'proj1.tag': '用户洞察 · 剪辑',
      'proj1.title': '剪映自动字幕痛点分析',
      'proj1.desc': '在制作英语教学短视频的过程中，沉淀出剪映自动字幕两大痛点：断句不按意群划分、英文大小写/标点/断句处理差；并观察到 AI 剪辑工具正加速迭代。',
      'proj2.tag': 'AI 语音',
      'proj2.title': 'Minimax 语音克隆课程语音包',
      'proj2.desc': '依托 Minimax 完成语音克隆，批量生成标准化课程语音包，保障 AI 口语交互自然流畅。',
      'proj3.tag': '大模型工作流',
      'proj3.title': 'FreeTalk E-S-A 大模型自动出题工作流',
      'proj3.desc': '基于 FreeTalk E-S-A 流程搭建大模型自动出题工作流，撰写提示词控制大模型稳定出题，并全程监控出题质量。',
      'proj4.tag': '知识库优化',
      'proj4.title': 'LLM 新加坡知识库优化',
      'proj4.desc': '参与 LLM 新加坡知识库优化项目，重构 500+ 条问答对的语义逻辑与事实准确性，提升 AI 回复用户满意度。',

      'skill.title': '技能',
      'skill.g1': 'AI 与大模型',
      'skill.g1t1': 'Prompt 撰写',
      'skill.g1t2': 'E-S-A 大模型自动出题工作流',
      'skill.g1t3': 'LLM 知识库优化',
      'skill.g1t4': 'AI 辅助翻译与内容生成',
      'skill.g2': '语音与音频',
      'skill.g2t1': 'Minimax 语音克隆',
      'skill.g2t2': 'AI 智能配音',
      'skill.g2t3': '英文语音转写与质检',
      'skill.g3': '剪辑与创作',
      'skill.g3t5': '关注剪辑区 UP 主',
      'skill.g4': '数据与办公',
      'skill.g4t1': 'Excel / Python（基础）',
      'skill.g4t2': '数据整理与标签体系搭建',
      'skill.g4t3': '竞品调研',
      'skill.g5': '语言与证书',
      'skill.g5t1': '英语专八（良好）',
      'skill.g5t2': '英语专四（良好）',
      'skill.g5t4': '中英互译 10 万+ 字',

      'honor.title': '荣誉与奖项',
      'honor.cat1': '竞赛类',
      'honor.cat1v': '全国大学生翻译大赛二等奖 · 外研社国才杯阅读大赛一等奖 · 外研社国才杯演讲大赛一等奖 · 国际人才考试初级优秀证书',
      'honor.cat2': '综合类',
      'honor.cat2v': '内蒙古财经大学三好学生 · 校级优秀毕业生',

      'proj5.tag': '个人项目',
      'proj5.title': '英文名生成器 Name·',
      'proj5.desc': '为英语学习者打造的纯前端工具：输入中文名匹配发音相近的真实英文名（如「欣雨」→ Sylvia），或按性别、风格、含义从 668 个名字中挑选，支持发音朗读与收藏。',
      'proj5.cta': '访问网站',
      'contact.title': '联系我',
      'contact.line': '期待与 AI 产品、视频剪辑、音频创作方向的团队交流——欢迎通过邮件或电话联系我。',
      'contact.email': '邮箱',
      'contact.phone': '电话',
      'contact.city': '意向城市',
      'contact.cityV': '北京 / 天津 / 广州 / 深圳 / 上海',
      'contact.website': '个人主页',
      'contact.resume': '下载简历 PDF',

      'footer.note': 'AI 产品方向求职主页 · 纯静态页面，部署于 GitHub Pages'
    },

    en: {
      'meta.title': 'Sylvia Hao (郝馨雨) | Job-Seeking Homepage — AI Product',
      'a11y.skip': 'Skip to main content',
      'nav.brand': '郝馨雨 · Sylvia',
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.skills': 'Skills',
      'nav.honors': 'Honors',
      'nav.contact': 'Contact',
      'nav.resume': 'Resume',

      'hero.photoAlt': 'Portrait of Sylvia Hao (郝馨雨)',
      'hero.sticker': '✨ AI Product',
      'hero.eyebrow': "Hi, I'm",
      'hero.role': 'AI Product Intern',
      'hero.tagline': 'An MTI student who knows AI tools and content products \u2014 I write prompts, build LLM workflows, and understand content creation, treating every requirement as a product.',
      'hero.chip1': 'Female · 26 · CPC member',
      'hero.chip2': 'Open to: Beijing / Tianjin / Guangzhou / Shenzhen / Shanghai',
      'hero.chip3': 'TEM-8 (Good)',
      'hero.cta1': 'View Experience',
      'hero.cta2': 'Download Resume',

      'about.title': 'About Me',
      'about.p1': 'An MTI (Master of Translation & Interpreting) student with hands-on experience in AI audio (voice cloning, AI dubbing, speech-data QA), LLM workflow design, and prompt writing, gained across education and tech-company internships. As a teaching-video creator, I work daily with tools like CapCut and have developed sharp, first-hand insights into user pain points in subtitling and editing. Skilled in competitor research, cross-functional collaboration with algorithm engineers, and data organization \u2014 I\u2019m looking to grow as an AI Product intern',
      'about.edu': 'Education',
      'about.eduV': 'Yanshan University · MTI in English Translation (3rd year)',
      'about.ba': "Bachelor's",
      'about.baV': 'Inner Mongolia University of Finance & Economics · Business English',
      'about.city': 'Open to',
      'about.cityV': 'Beijing / Tianjin / Guangzhou / Shenzhen / Shanghai',
      'about.ename': 'English name',
      'about.enameV': 'Sylvia · Xinyu Hao (pinyin)',
      'about.lang': 'Languages',
      'about.langV': 'TEM-8 (Good) · TEM-4 (Good) · CET-4/6',

      'exp.title': 'Experience',
      'exp1.company': 'Yuanfudao · Zebra AI',
      'exp1.role': 'English Teaching R&D Intern (AI English Program)',
      'exp1.date': 'Mar 2026 – Jun 2026',
      'exp1.p1': 'Used Minimax for voice cloning to batch-produce standardized course audio packs, keeping AI speaking interactions natural and smooth.',
      'exp1.p2': 'Produced and published English teaching short videos end-to-end; coordinated bilingual subtitle creation and proofreading across the curriculum.',
      'exp1.p3': 'Gained hands-on user insights into editing tools from video production: CapCut auto-captions break lines without semantic grouping and mishandle English capitalization/punctuation \u2014 while I keep tracking the fast-evolving AI editing-tool landscape.',
      'exp2.company': 'Hongen Wanmei (iHuman)',
      'exp2.role': 'English Teaching R&D Intern (AI English · FreeTalk App)',
      'exp2.date': 'Sep 2025 – Jan 2026',
      'exp2.p1': 'Built an LLM auto-question-generation workflow on FreeTalk\u2019s E-S-A pipeline; wrote prompts to keep generation stable and monitored output quality end-to-end.',
      'exp2.p2': 'Ran beta testing across scenarios to validate features and stability and drove fixes; conducted competitor research covering features, pricing, and takeaways.',
      'exp3.company': 'Wulu Education',
      'exp3.role': 'AI Content Optimization Intern (Singapore Project)',
      'exp3.date': 'Sep 2024 – Jun 2025',
      'exp3.p1': 'Joined the LLM knowledge-base optimization project for Singapore; restructured 500+ Q&A pairs for better semantics and factual accuracy, improving AI reply satisfaction.',
      'exp3.p2': 'Collaborated with algorithm engineers to write analysis reports on model knowledge gaps and logical errors, feeding model iteration.',
      'exp4.company': 'Chengdu TAL (Xueersi)',
      'exp4.role': 'Translation Intern',
      'exp4.date': 'Apr 2025 – Aug 2025',
      'exp4.p1': 'Independently translated WeChat articles, course PPTs, and contracts between Chinese and English \u2014 100,000+ characters in total.',
      'exp4.p2': 'Used AI tools to dub and add English subtitles to 8 online courses, improving post-production efficiency by ~30%.',
      'exp5.company': 'Hithink DOTS',
      'exp5.role': 'English Speech Annotation Intern',
      'exp5.date': 'Jun 2024 – Sep 2024',
      'exp5.p1': 'Transcribed and corrected AI-processed English speech data \u2014 about 2 hours of audio per day.',
      'exp5.p2': 'Designed a QA workflow for speech labeling, raising team accuracy from 92% to 98%+.',
      'exp6.company': 'TAL Education Group',
      'exp6.role': 'Content Review Intern',
      'exp6.date': 'Dec 2024 – Feb 2025',
      'exp6.p1': 'Reviewed and localized imported children\u2019s books (G1\u2013G10) \u2014 200+ titles; led review for the \u201CPoint-and-Read Word\u201D program and built a topic/genre tagging system.',
      'exp7.company': 'Yanshan University International College',
      'exp7.role': 'Teaching Assistant',
      'exp7.date': 'Jul 2023 – Sep 2023',
      'exp7.p1': 'Assisted foreign teachers with English teaching; designed and ran 4 tutoring workshops, with a 100% class pass rate.',

      'proj.title': 'Projects & Insights',
      'proj1.tag': 'User Insight · Editing',
      'proj1.title': 'CapCut Auto-Caption Pain-Point Analysis',
      'proj1.desc': 'While producing English teaching short videos, I identified two pain points in CapCut\u2019s auto-captions: line breaks ignore semantic phrasing, and English capitalization/punctuation handling is weak \u2014 while observing that AI editing tools are iterating fast.',
      'proj2.tag': 'AI Audio',
      'proj2.title': 'Minimax Voice-Cloned Course Audio',
      'proj2.desc': 'Used Minimax voice cloning to batch-generate standardized course audio packs, keeping AI spoken interaction natural and fluent.',
      'proj3.tag': 'LLM Workflow',
      'proj3.title': 'FreeTalk E-S-A LLM Auto Question-Generation',
      'proj3.desc': 'Built an LLM auto-question-generation workflow on the FreeTalk E-S-A pipeline \u2014 writing prompts to stabilize output and monitoring quality throughout.',
      'proj4.tag': 'Knowledge Base',
      'proj4.title': 'LLM Singapore Knowledge-Base Optimization',
      'proj4.desc': 'Joined the LLM Singapore knowledge-base optimization project, restructuring 500+ Q&A pairs for semantic logic and factual accuracy to boost user satisfaction with AI replies.',

      'skill.title': 'Skills',
      'skill.g1': 'AI & LLMs',
      'skill.g1t1': 'Prompt Writing',
      'skill.g1t2': 'E-S-A LLM Question-Generation Workflow',
      'skill.g1t3': 'LLM Knowledge-Base Optimization',
      'skill.g1t4': 'AI-Assisted Translation & Content Generation',
      'skill.g2': 'Voice & Audio',
      'skill.g2t1': 'Minimax Voice Cloning',
      'skill.g2t2': 'AI Smart Dubbing',
      'skill.g2t3': 'English Speech Transcription & QA',
      'skill.g3': 'Editing & Creation',
      'skill.g3t5': 'Follows editing-focused creators',
      'skill.g4': 'Data & Office',
      'skill.g4t1': 'Excel / Python (basic)',
      'skill.g4t2': 'Data Organization & Tagging Systems',
      'skill.g4t3': 'Competitor Research',
      'skill.g5': 'Language & Certificates',
      'skill.g5t1': 'TEM-8 (Good)',
      'skill.g5t2': 'TEM-4 (Good)',
      'skill.g5t4': '100,000+ characters translated CN\u2194EN',

      'honor.title': 'Honors & Awards',
      'honor.cat1': 'Competitions',
      'honor.cat1v': '2nd Prize \u2014 National College Students Translation Contest \u00B7 1st Prize \u2014 FLTRP Guocai Cup Reading Contest \u00B7 1st Prize \u2014 FLTRP Guocai Cup Speech Contest \u00B7 Excellent Certificate \u2014 International Talent Examination (Elementary)',
      'honor.cat2': 'Campus Honors',
      'honor.cat2v': 'Merit Student \u00B7 Outstanding Graduate of Inner Mongolia University of Finance & Economics',

      'proj5.tag': 'Personal Project',
      'proj5.title': 'Name · English-Name Finder',
      'proj5.desc': 'A pure front-end tool for English learners: match your Chinese name to a real, pronounceable English name (e.g. Xinyu \u2192 Sylvia), or browse 668 names by gender, style, and meaning \u2014 with pronunciation audio and favorites.',
      'proj5.cta': 'Visit Website',
      'contact.title': 'Get in Touch',
      'contact.line': 'Open to conversations with teams in AI products, video editing, and audio creation \u2014 reach me anytime by email or phone.',
      'contact.email': 'Email',
      'contact.phone': 'Phone',
      'contact.city': 'Open to',
      'contact.cityV': 'Beijing / Tianjin / Guangzhou / Shenzhen / Shanghai',
      'contact.website': 'Personal Website',
      'contact.resume': 'Download Resume (PDF)',

      'footer.note': 'Job-seeking homepage \u2014 AI Product \u00B7 static site, deployed on GitHub Pages'
    }
  };

  /* ---------- 语言应用 ---------- */
  var LANG_KEY = 'xy-home-lang';

  function getSavedLang() {
    try { return localStorage.getItem(LANG_KEY) || 'zh'; } catch (e) { return 'zh'; }
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.zh;
    var nodes = document.querySelectorAll('[data-i18n]');
    Array.prototype.forEach.call(nodes, function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] != null) {
        if (el.tagName === 'TITLE') { el.textContent = dict[key]; }
        else { el.textContent = dict[key]; }
      }
    });
    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    Array.prototype.forEach.call(attrNodes, function (el) {
      var attr = el.getAttribute('data-i18n-attr');
      var key = el.getAttribute('data-i18n');
      if (attr && dict[key] != null) { el.setAttribute(attr, dict[key]); }
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    var toggle = document.getElementById('lang-toggle');
    if (toggle) { toggle.textContent = lang === 'zh' ? 'EN' : '中文'; }
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
  }

  /* ---------- 移动端导航 ---------- */
  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    if (!toggle || !menu) { return; }

    function setOpen(open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? (document.documentElement.lang === 'en' ? 'Close menu' : '关闭菜单') : (document.documentElement.lang === 'en' ? 'Open menu' : '打开菜单'));
    }

    toggle.addEventListener('click', function () {
      setOpen(!menu.classList.contains('open'));
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setOpen(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); }
    });
  }

  /* ---------- 滚动高亮当前区块 ---------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-menu > a[href^="#"]'));
    if (!links.length) { return; }
    var sections = links.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          links.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- 浮现动画 ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) { return; }
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 初始化 ---------- */
  function init() {
    var lang = getSavedLang();
    applyLang(lang);

    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = document.documentElement.lang === 'en' ? 'zh' : 'en';
        applyLang(next);
      });
    }

    initNav();
    initScrollSpy();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
