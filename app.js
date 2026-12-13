/* GitHub Profile README Generator (Arabic / English). Everything runs in the browser. */
(function () {
  'use strict';

  const STORAGE_KEY = 'readmegen:v1';
  const UI_LANG_KEY = 'readmegen:ui';

  const UI = {
    ar: {
      appName: 'مولّد README لبروفايل GitHub', reset: 'البدء من جديد', preview: 'المعاينة', markdown: 'الكود',
      copy: 'نسخ الكود', downloadMd: 'تحميل README.md', copied: 'تم النسخ ✓', confirmReset: 'سيتم مسح كل ما كتبته. متأكد؟',
      footer: 'أداة مجانية ومفتوحة المصدر',
      howTitle: 'كيف أضيفه لبروفايلي؟',
      how: [
        'أنشئ مستودعاً جديداً على GitHub باسم مطابق لاسم مستخدمك تماماً، واجعله عاماً (Public).',
        'فعّل خيار "Add a README file" عند الإنشاء.',
        'افتح ملف README.md واضغط على أيقونة القلم، ثم الصق الكود واحفظ (Commit).',
        'افتح صفحة بروفايلك وسترى النتيجة.'
      ],
      sections: { basics: 'الأساسيات', about: 'عنك', socials: 'روابط التواصل', skills: 'المهارات والأدوات', stats: 'الإحصائيات والإضافات' },
      groups: { languages: 'لغات البرمجة', frontend: 'الواجهات', backend: 'الخوادم', mobile: 'الجوال والألعاب', data: 'البيانات والذكاء الاصطناعي', tools: 'الأدوات والسحابة' },
      f: {
        readmeLang: 'لغة الـ README', username: 'اسم المستخدم في GitHub', name: 'اسمك', role: 'سطر تعريفي قصير',
        intro: 'نبذة (اختياري)', working: 'أعمل حالياً على', learning: 'أتعلم حالياً', collab: 'أبحث عن تعاون في',
        ask: 'اسألني عن', fun: 'معلومة طريفة', linkedin: 'LinkedIn (الاسم أو الرابط)', x: 'X / تويتر (@الاسم)',
        website: 'موقعك الشخصي', email: 'البريد الإلكتروني', youtube: 'YouTube (@القناة أو الرابط)',
        views: 'عدّاد زيارات البروفايل', stats: 'بطاقة الإحصائيات', langs: 'أكثر اللغات استخداماً', streak: 'سلسلة المساهمات (Streak)',
        trophies: 'الكؤوس (Trophies)', theme: 'ثيم البطاقات', skillSearch: 'ابحث عن مهارة…'
      },
      needUser: 'اكتب اسم المستخدم لتظهر الإحصائيات.', badUser: 'اسم المستخدم غير صحيح.'
    },
    en: {
      appName: 'GitHub Profile README Generator', reset: 'Start over', preview: 'Preview', markdown: 'Markdown',
      copy: 'Copy markdown', downloadMd: 'Download README.md', copied: 'Copied ✓', confirmReset: 'This clears everything you typed. Are you sure?',
      footer: 'Free and open source',
      howTitle: 'How do I add it to my profile?',
      how: [
        'Create a new public repository whose name is exactly your GitHub username.',
        'Tick "Add a README file" when creating it.',
        'Open README.md, click the pencil icon, paste the markdown and commit.',
        'Open your profile page to see the result.'
      ],
      sections: { basics: 'Basics', about: 'About you', socials: 'Social links', skills: 'Skills and tools', stats: 'Stats and extras' },
      groups: { languages: 'Languages', frontend: 'Frontend', backend: 'Backend', mobile: 'Mobile and games', data: 'Data and AI', tools: 'Tools and cloud' },
      f: {
        readmeLang: 'README language', username: 'GitHub username', name: 'Your name', role: 'Short tagline',
        intro: 'Intro (optional)', working: "I'm currently working on", learning: "I'm currently learning", collab: "I'm looking to collaborate on",
        ask: 'Ask me about', fun: 'Fun fact', linkedin: 'LinkedIn (handle or URL)', x: 'X / Twitter (@handle)',
        website: 'Website', email: 'Email', youtube: 'YouTube (@channel or URL)',
        views: 'Profile views counter', stats: 'Stats card', langs: 'Top languages', streak: 'Contribution streak',
        trophies: 'Trophies', theme: 'Card theme', skillSearch: 'Search skills…'
      },
      needUser: 'Type your username to show the stats.', badUser: 'That username is not valid.'
    }
  };

  // Text that goes into the README itself follows the README language.
  const OUT = {
    ar: {
      hi: name => `مرحباً 👋، أنا ${name}`, hiNoName: 'مرحباً 👋', views: 'زيارات البروفايل',
      working: '🔭 أعمل حالياً على', learning: '🌱 أتعلم حالياً', collab: '👯 أبحث عن تعاون في', ask: '💬 اسألني عن', fun: '⚡ معلومة طريفة:',
      connect: '🤝 تواصل معي', skills: '🛠️ المهارات والأدوات', stats: '📊 إحصائياتي على GitHub', trophies: '🏆 الكؤوس'
    },
    en: {
      hi: name => `Hi 👋, I'm ${name}`, hiNoName: 'Hi there 👋', views: 'Profile views',
      working: "🔭 I'm currently working on", learning: "🌱 I'm currently learning", collab: "👯 I'm looking to collaborate on", ask: '💬 Ask me about', fun: '⚡ Fun fact:',
      connect: '🤝 Connect with me', skills: '🛠️ Languages and tools', stats: '📊 GitHub stats', trophies: '🏆 Trophies'
    }
  };

  const THEMES = ['default', 'dark', 'radical', 'tokyonight', 'onedark', 'dracula', 'gruvbox'];
  const TROPHY_THEME = { default: 'flat', dark: 'darkhub' };

  const SOCIALS = {
    linkedin: { label: 'LinkedIn', color: '0A66C2', logo: 'linkedin', url: h => /^https?:/i.test(h) ? h : `https://www.linkedin.com/in/${h.replace(/^@/, '')}` },
    x: { label: 'X', color: '000000', logo: 'x', url: h => /^https?:/i.test(h) ? h : `https://x.com/${h.replace(/^@/, '')}` },
    youtube: { label: 'YouTube', color: 'FF0000', logo: 'youtube', url: h => /^https?:/i.test(h) ? h : `https://www.youtube.com/${h.startsWith('@') ? h : '@' + h}` },
    website: { label: 'Website', color: '0F766E', logo: 'googlechrome', url: h => /^[a-z][a-z0-9+.-]*:/i.test(h) ? h : `https://${h}` },
    email: { label: 'Email', color: 'D14836', logo: 'gmail', url: h => `mailto:${h}` }
  };

  const defaults = () => ({
    readmeLang: 'ar', username: '', name: '', role: '', intro: '',
    working: '', learning: '', collab: '', ask: '', fun: '',
    linkedin: '', x: '', website: '', email: '', youtube: '',
    skills: ['js', 'html', 'css', 'git'],
    views: true, stats: true, langs: true, streak: true, trophies: false, theme: 'default'
  });

  let uiLang = localStorage.getItem(UI_LANG_KEY) || ((navigator.language || 'ar').slice(0, 2) === 'en' ? 'en' : 'ar');
  if (!UI[uiLang]) uiLang = 'ar';
  let state = load();
  let skillFilter = '';

  function load() {
    const base = defaults();
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (data && typeof data === 'object') {
        for (const k of Object.keys(base)) if (k in data && typeof data[k] === typeof base[k]) base[k] = data[k];
        if (!Array.isArray(base.skills)) base.skills = [];
        base.skills = base.skills.filter(x => typeof x === 'string');
      }
    } catch (e) { /* ignore */ }
    if (!localStorage.getItem(STORAGE_KEY)) base.readmeLang = uiLang;
    if (!THEMES.includes(base.theme)) base.theme = 'default';
    return base;
  }
  let timer;
  function persist() { clearTimeout(timer); timer = setTimeout(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(state)), 200); }

  // ---------- helpers ----------
  const $ = s => document.querySelector(s);
  const t = k => UI[uiLang][k];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const validUser = u => /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(u);
  const httpOnly = u => (/^(https?:|mailto:)/i.test(u) ? u : '');
  function el(tag, attrs = {}, kids = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    (Array.isArray(kids) ? kids : [kids]).forEach(c => c && n.append(c));
    return n;
  }

  // ---------- markdown generation ----------
  function generate() {
    const s = state, o = OUT[s.readmeLang], L = s.readmeLang;
    const user = s.username.trim();
    const okUser = validUser(user);
    const u = encodeURIComponent(user);
    const out = [];
    if (L === 'ar') out.push('<div dir="rtl">', '');

    out.push(`<h1 align="center">${esc(s.name.trim() ? o.hi(s.name.trim()) : o.hiNoName)}</h1>`);
    if (s.role.trim()) out.push(`<h3 align="center">${esc(s.role.trim())}</h3>`);
    out.push('');

    if (okUser && s.views) {
      out.push(`<p align="center"><img src="https://komarev.com/ghpvc/?username=${u}&label=${encodeURIComponent(o.views)}&color=0e75b6&style=flat" alt="${esc(o.views)}" /></p>`, '');
    }

    const intro = s.intro.split('\n').map(x => x.trim()).filter(Boolean);
    if (intro.length) { intro.forEach(p => out.push(esc(p), '')); }

    const facts = ['working', 'learning', 'collab', 'ask'].filter(k => s[k].trim()).map(k => `- ${o[k]} **${esc(s[k].trim())}**`);
    if (s.fun.trim()) facts.push(`- ${o.fun} ${esc(s.fun.trim())}`);
    if (facts.length) out.push(...facts, '');

    const links = Object.entries(SOCIALS).filter(([k]) => s[k].trim()).map(([k, cfg]) => {
      const href = httpOnly(cfg.url(s[k].trim()));
      if (!href) return '';
      const badge = `https://img.shields.io/badge/${encodeURIComponent(cfg.label)}-${cfg.color}?style=for-the-badge&logo=${cfg.logo}&logoColor=white`;
      return `<a href="${esc(href)}" target="_blank"><img src="${badge}" alt="${cfg.label}" /></a>`;
    }).filter(Boolean);
    if (links.length) out.push(`<h3>${o.connect}</h3>`, '', `<p align="center">\n${links.join('\n')}\n</p>`, '');

    if (s.skills.length) {
      out.push(`<h3>${o.skills}</h3>`, '', `<p align="center"><a href="https://skillicons.dev"><img src="https://skillicons.dev/icons?i=${s.skills.map(encodeURIComponent).join(',')}&perline=10" alt="skills" /></a></p>`, '');
    }

    if (okUser && (s.stats || s.langs || s.streak)) {
      const loc = L === 'ar' ? '&locale=ar' : '';
      const th = encodeURIComponent(s.theme);
      const imgs = [];
      if (s.stats) imgs.push(`<img height="165" src="https://github-readme-stats.vercel.app/api?username=${u}&show_icons=true&hide_border=true&theme=${th}${loc}" alt="GitHub stats" />`);
      if (s.langs) imgs.push(`<img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=${u}&layout=compact&hide_border=true&theme=${th}${loc}" alt="Top languages" />`);
      if (s.streak) imgs.push(`<img height="165" src="https://streak-stats.demolab.com/?user=${u}&hide_border=true&theme=${th}${loc}" alt="GitHub streak" />`);
      out.push(`<h3>${o.stats}</h3>`, '', `<p align="center">\n${imgs.join('\n')}\n</p>`, '');
    }
    if (okUser && s.trophies) {
      const th = encodeURIComponent(TROPHY_THEME[s.theme] || s.theme);
      out.push(`<h3>${o.trophies}</h3>`, '', `<p align="center"><img src="https://github-profile-trophy.vercel.app/?username=${u}&theme=${th}&no-frame=true&margin-w=4&row=1" alt="Trophies" /></p>`, '');
    }

    if (L === 'ar') out.push('</div>', '');
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  // Minimal renderer for the markdown this tool produces (user text is already escaped).
  function render(md) {
    const html = [];
    let list = null, para = [];
    const inline = s => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    const flushPara = () => { if (para.length) { html.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
    const flushList = () => { if (list) { html.push(`<ul>${list.map(li => `<li>${inline(li)}</li>`).join('')}</ul>`); list = null; } };
    md.split('\n').forEach(line => {
      if (/^\s*</.test(line)) { flushPara(); flushList(); html.push(line); }
      else if (/^- /.test(line)) { flushPara(); (list = list || []).push(line.slice(2)); }
      else if (!line.trim()) { flushPara(); flushList(); }
      else { flushList(); para.push(line); }
    });
    flushPara(); flushList();
    return html.join('\n');
  }

  // ---------- form ----------
  function input(key, type = 'text', opts = {}) {
    const f = t('f');
    let control;
    if (type === 'textarea') { control = el('textarea', { rows: '3' }); control.value = state[key]; }
    else if (type === 'checkbox') { control = el('input', { type: 'checkbox' }); control.checked = !!state[key]; }
    else if (type === 'select') {
      control = el('select');
      opts.options.forEach(([v, label]) => control.append(el('option', { value: v, text: label })));
      control.value = state[key];
    } else { control = el('input', { type, dir: opts.ltr ? 'ltr' : 'auto', autocomplete: 'off' }); control.value = state[key]; }
    control.id = 'f-' + key;
    control.addEventListener(type === 'checkbox' || type === 'select' ? 'change' : 'input', () => {
      state[key] = type === 'checkbox' ? control.checked : control.value;
      if (key === 'username') checkUser();
      update();
    });
    const lab = el('label', { class: `field ${type === 'checkbox' ? 'check' : ''} ${type === 'textarea' ? 'full' : ''}`, for: control.id });
    if (type === 'checkbox') lab.append(control, el('span', { text: f[key] }));
    else lab.append(el('span', { text: f[key] }), control);
    return lab;
  }

  const card = (key, kids) => el('details', { class: 'card', open: '', 'data-section': key }, [el('summary', { text: t('sections')[key] }), ...kids]);

  function renderForm() {
    const form = $('#form');
    form.innerHTML = '';
    const userMsg = el('p', { id: 'userMsg', class: 'hint' });

    form.append(card('basics', [el('div', { class: 'grid' }, [
      input('readmeLang', 'select', { options: [['ar', 'العربية'], ['en', 'English']] }),
      input('username', 'text', { ltr: true }),
      input('name'), input('role'), input('intro', 'textarea')
    ]), userMsg]));

    form.append(card('about', [el('div', { class: 'grid' }, ['working', 'learning', 'collab', 'ask', 'fun'].map(k => input(k)))]));
    form.append(card('socials', [el('div', { class: 'grid' }, [
      input('linkedin', 'text', { ltr: true }), input('x', 'text', { ltr: true }), input('youtube', 'text', { ltr: true }),
      input('website', 'text', { ltr: true }), input('email', 'email', { ltr: true })
    ])]));

    // skills picker
    const search = el('input', { type: 'search', placeholder: t('f').skillSearch, class: 'skill-search', 'aria-label': t('f').skillSearch });
    search.value = skillFilter;
    const groupsWrap = el('div');
    const drawSkills = () => {
      groupsWrap.innerHTML = '';
      const q = skillFilter.trim().toLowerCase();
      window.SKILL_GROUPS.forEach(g => {
        const items = g.items.filter(([id, name]) => !q || name.toLowerCase().includes(q) || id.includes(q));
        if (!items.length) return;
        const box = el('div', { class: 'chips' });
        items.forEach(([id, name]) => {
          const on = state.skills.includes(id);
          box.append(el('button', {
            type: 'button', class: 'chip' + (on ? ' on' : ''), 'aria-pressed': String(on), title: name,
            onclick: () => {
              state.skills = on ? state.skills.filter(x => x !== id) : [...state.skills, id];
              drawSkills(); update();
            }
          }, [el('img', { src: `https://skillicons.dev/icons?i=${id}`, alt: '', loading: 'lazy', width: '20', height: '20' }), el('span', { text: name })]));
        });
        groupsWrap.append(el('h4', { text: t('groups')[g.key] }), box);
      });
    };
    search.addEventListener('input', () => { skillFilter = search.value; drawSkills(); });
    drawSkills();
    form.append(card('skills', [search, groupsWrap]));

    form.append(card('stats', [el('div', { class: 'grid' }, [
      input('views', 'checkbox'), input('stats', 'checkbox'), input('langs', 'checkbox'), input('streak', 'checkbox'), input('trophies', 'checkbox'),
      input('theme', 'select', { options: THEMES.map(x => [x, x]) })
    ])]));
    checkUser();
  }

  function checkUser() {
    const msg = $('#userMsg');
    if (!msg) return;
    const u = state.username.trim();
    msg.textContent = !u ? t('needUser') : validUser(u) ? '' : t('badUser');
    msg.classList.toggle('warn', !!u && !validUser(u));
  }

  function update() {
    const md = generate();
    $('#mdPane').value = md;
    const pane = $('#previewPane');
    pane.innerHTML = render(md);
    persist();
  }

  // ---------- chrome ----------
  function applyUi() {
    document.documentElement.lang = uiLang;
    document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    $('#uiLangBtn').textContent = uiLang === 'ar' ? 'English' : 'العربية';
    $('#howList').innerHTML = '';
    t('how').forEach(s => $('#howList').append(el('li', { text: s })));
    document.title = t('appName');
  }
  function toast(msg) {
    const n = $('#toast'); n.textContent = msg; n.classList.add('show');
    clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove('show'), 1800);
  }

  $('#uiLangBtn').addEventListener('click', () => {
    uiLang = uiLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem(UI_LANG_KEY, uiLang);
    applyUi(); renderForm();
  });
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm(t('confirmReset'))) return;
    state = defaults(); state.readmeLang = uiLang; renderForm(); update();
  });
  document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === b));
    const md = b.dataset.tab === 'markdown';
    $('#mdPane').hidden = !md; $('#previewPane').hidden = md;
  }));
  $('#copyBtn').addEventListener('click', async () => {
    const md = $('#mdPane').value;
    try { await navigator.clipboard.writeText(md); }
    catch (e) { const ta = $('#mdPane'); const h = ta.hidden; ta.hidden = false; ta.select(); document.execCommand('copy'); ta.hidden = h; }
    toast(t('copied'));
  });
  $('#downloadBtn').addEventListener('click', () => {
    const a = el('a', { href: URL.createObjectURL(new Blob([$('#mdPane').value], { type: 'text/markdown' })), download: 'README.md' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  applyUi(); renderForm(); update();
})();
