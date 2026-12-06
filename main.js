(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover:hover)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Projects (verified data only) ---------- */
  const projects = [
    {
      id: 'foodify', f: ['hack'], kind: 'UI design event · App design', year: '', title: 'Foodify',
      img: 'assets/work/foodify-thumb.webp', tags: ['UI design', 'App'], award: '2nd prize',
      line: 'A food app design that won 2nd prize in UI design at a college-level association event.',
      tagline: 'A food app design that won 2nd prize in UI design at a college-level association event.',
      imgs: ['assets/work/foodify-mockup.webp']
    },
    {
      id: 'swagat', f: ['product'], kind: 'Mobile app · Self-initiated', year: '2025', title: 'Swagat Stay',
      img: 'assets/swagat.webp', tags: ['Product', 'UX research'],
      line: 'Full monthly price shown before a listing opens.',
      tagline: 'Finding a PG in a new city, with verified listings and the full price up front.',
      meta: '12 weeks · Solo: UX research, UX/UI and interaction design',
      problems: ['No verified information about stays', 'Hidden fees and unclear pricing', 'Complicated booking flows', 'Trust and safety concerns'],
      solutions: ['Verified listings with real photos and reviews', 'The full monthly price shown before a listing opens', 'Quick filters and a four-tab structure', 'A price breakdown that stays visible through booking', 'Onboarding built on three promises: verified stays, flexible duration, transparent pricing'],
      extra: 'Research showed that hidden fees break trust, real photos and reviews matter, searching takes weeks, and users are phone-first.',
      imgs: ['assets/swagat.webp', 'assets/swagat-2.webp'],
      link: 'swagat-stay', linkText: 'Read case study', page: 'swagat-stay'
    },
    {
      id: 'vtiara', f: ['web'], kind: 'Website · VTIARA', year: '2026', title: 'VTIARA Hair & Skin Clinic',
      img: 'assets/work/vtiara-site.webp', tags: ['Web', 'UI'],
      line: 'From a treatment search to a booked consultation.',
      tagline: 'From searching for a treatment to a booked consultation.',
      meta: 'Designed in my full-time role at VTIARA',
      problems: ['A long treatment list written in medical terms', 'Patients want to know who will treat them', 'The clinic needs booked consultations'],
      solutions: ['Treatments grouped by hair or skin concern', 'Specialists shown up front', 'Branch pages for Indiranagar and New BEL Road, with maps', 'Booking, call and WhatsApp always one tap away'],
      link: 'https://vtiaraclinic.com', linkText: 'Live website', page: 'vtiara-website',
      imgs: ['assets/work/vtiara-site.webp', 'assets/vtiara.webp']
    },
    {
      id: 'lsf', f: ['product', 'web'], kind: 'Web app · Self-initiated', year: '2025', title: 'Local Service Finder',
      img: 'assets/lsf.webp', tags: ['Product', 'Web'],
      line: 'Verified local help, with the price shown up front.',
      tagline: 'Electricians, plumbers and repairs you can trust, booked in minutes.',
      meta: 'Solo: UX research, UX/UI, interaction design and brand identity',
      problems: ['Local help is hard to find', 'No way to tell who is verified', 'Unclear prices', 'Late or missed visits'],
      solutions: ['Discovery built around the service you need', 'Verified professionals', 'Clear prices before booking', 'A brand system: lightning-bolt mark, cards, uniforms and toolboxes'],
      imgs: ['assets/lsf.webp', 'assets/lsf-brand.webp'],
      link: 'local-service-finder', linkText: 'Read case study', page: 'local-service-finder'
    },
    {
      id: 'irctc', f: ['product'], kind: 'UX audit · Self-initiated', year: '2025', title: 'IRCTC heuristic evaluation',
      img: 'assets/work/irctc.webp', tags: ['UX audit'],
      line: "A usability audit of one of India's most-used booking sites.",
      tagline: "A solo usability audit of one of India's most-used booking websites.",
      meta: "Nielsen's 10 heuristics, each with a severity rating and a recommendation",
      imgs: ['assets/work/irctc.webp'],
      link: 'irctc-audit', linkText: 'Read case study', page: 'irctc-audit'
    },
    {
      id: 'brightchamps', f: ['intern', 'product'], kind: 'EdTech · Internship', year: '2026', title: 'BrightCHAMPS maths modules',
      img: 'assets/work/bc-1.webp', tags: ['Intern', 'EdTech'],
      line: 'Interactive maths lessons for UK Grades 4–9.',
      tagline: 'Interactive maths lessons that keep complex concepts simple.',
      meta: 'Design Intern · Jan – Feb 2026',
      imgs: ['assets/work/bc-1.webp', 'assets/work/bc-2.webp'],
      solutions: ['250+ interactive UI screens for UK Grades 4–9', 'Layouts that simplify complex concepts', 'Visual consistency across modules', 'Hierarchy and readability suited to each age group']
    },
    {
      id: 'gnanavasi', f: ['intern', 'product'], kind: 'Product design · Internship', year: '2026', title: 'Gnanavasi Technology',
      img: 'assets/work/gn-thumb.webp', tags: ['Intern', 'Mobile & web'],
      line: 'Features taken from requirements to hi-fi UI.',
      tagline: 'End-to-end product design across mobile and web.',
      meta: 'Junior Product Designer · Jan – Apr 2026 · The product screens are internal, so the visuals below illustrate my process, not the real product',
      imgs: ['assets/work/gn-process.webp', 'assets/work/gn-thumb.webp'], fit: 'contain',
      solutions: ['Owned features end to end across mobile and web', 'Turned product requirements into user flows and wireframes', "Designed the hi-fi UI within the product's design system", 'Worked with stakeholders at every stage of a feature']
    },
    {
      id: 'agripredict', f: ['hack'], kind: '24-hour hackathon', year: '2025', title: 'AgriPredict',
      img: 'assets/work/agri-thumb.webp', tags: ['Hackathon', 'App'],
      line: '15+ screens and a clickable prototype in 24 hours.',
      tagline: 'An app that predicts vegetable prices and weather for farmers.',
      meta: 'Team of four · I owned the UI/UX; teammates built the backend and data integration',
      solutions: ['15+ screens', 'A complete clickable prototype', 'Delivered within the 24-hour hackathon'],
      imgs: ['assets/work/agri-mockup.webp']
    },
    {
      id: 'rescueride', f: ['hack'], kind: 'Hackathon', year: '2025', title: 'Rescue Ride',
      img: 'assets/work/rescue-1.webp', tags: ['Hackathon', 'Web'],
      line: 'An emergency-service concept, designed as a website.',
      tagline: 'An emergency-service concept, designed as a website in Figma and Canva.',
      meta: 'Hackathon · May 2025',
      imgs: ['assets/work/rescue-1.webp', 'assets/work/rescue-2.webp']
    },
    {
      id: 'vydehi', f: ['brand'], kind: 'Print · Avora client', year: '2026', title: 'Vydehi Institute brochures',
      img: 'assets/vydehi.webp', tags: ['Print', 'System'],
      line: '30+ brochures from one template system.',
      tagline: '30+ course brochures from one recognisable template system.',
      meta: 'Vydehi Institute of Medical Sciences',
      imgs: ['assets/vydehi.webp']
    },
    {
      id: 'veluguvani', f: ['brand'], kind: 'Editorial · Avora client', year: 'Monthly', title: 'Sri Veluguvani magazine',
      img: 'assets/veluguvani-spread.webp', tags: ['Editorial'],
      line: 'A 64-page Telugu monthly, designed every month.',
      tagline: 'A cover and 64 pages of inner layouts, every month.',
      meta: 'A Telugu political and social monthly from Annamayya District',
      imgs: ['assets/veluguvani.webp', 'assets/veluguvani-spread.webp']
    },
    {
      id: 'campaigns', f: ['brand'], kind: 'Campaigns · VTIARA', year: '2026', title: 'VTIARA treatment campaigns',
      img: 'assets/vtiara-social.webp', tags: ['Social', 'Ads'],
      line: 'Treatment ads built as problem, solution, benefit, CTA.',
      tagline: 'Clinical trust in a format that stops the scroll.',
      meta: 'Instagram, story and display creatives for hair fall, anti-ageing and pigmentation',
      imgs: ['assets/vtiara-social.webp', 'assets/vtiara-social-2.webp'],
      link: 'https://www.instagram.com/vtiaraclinic/', linkText: 'View work'
    },
    {
      id: 'thumbs', f: ['brand'], kind: 'Visual design', year: '2024–26', title: 'Thumbnails & billboards',
      img: 'assets/thumbs.webp', tags: ['Visual'],
      line: 'Readable in a second, on a phone or from a moving vehicle.',
      tagline: 'Designed to be read in a second, on a phone or from a moving vehicle.',
      meta: 'YouTube thumbnails and billboards for food and travel creators, plus posters',
      imgs: ['assets/thumbs.webp', 'assets/billboard.webp', 'assets/poster.webp'],
      link: 'https://www.behance.net/gallery/245303359/Graphic-Design-Works-Posters-Thumbnails', linkText: 'View work'
    }
  ];

  const list = $('#workList');
  list.innerHTML = projects.map((p, i) => `
    <article class="ri" data-id="${p.id}" data-f="${p.f.join(' ')}" tabindex="0" role="button">
      <span class="ri-num">${String(i + 1).padStart(2, '0')}</span>
      ${p.type ? `<div class="ri-thumb type" aria-hidden="true">${p.type === true ? '10' : p.type}</div>` : `<div class="ri-thumb"><img src="${p.img}" alt="" loading="lazy"></div>`}
      <div class="ri-main"><span class="ri-kind">${p.kind}</span><h3>${p.title}${p.award ? ` <span class="award">🏆 ${p.award}</span>` : ''}</h3><p>${p.line}</p>${p.link ? `<a class="ri-link" href="${p.link}"${p.link.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${p.linkText} <span>↗</span></a>` : ''}</div>
      <div class="ri-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <span class="ri-year">${p.year}</span>
      <span class="ri-arrow" aria-hidden="true">↗</span>
    </article>`).join('');
  const rows = $$('.ri', list);

  /* filters, with renumbering of visible rows */
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    const f = b.dataset.f; let n = 0;
    rows.forEach(r => {
      const show = f === 'all' || r.dataset.f.split(' ').includes(f);
      r.classList.toggle('hide', !show);
      if (show) $('.ri-num', r).textContent = String(++n).padStart(2, '0');
    });
  }));

  /* modal */
  const modal = $('#modal'), mBody = $('#mBody');
  let lastFocus = null;
  const ul = (h, arr) => arr && arr.length ? `<div><h4>${h}</h4><ul>${arr.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
  function openProject(id) {
    const p = projects.find(x => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    mBody.innerHTML = `
      <p class="m-kind">${p.kind}${p.year ? ` · ${p.year}` : ''}</p>
      <h3 class="m-title" id="mTitle">${p.title}</h3>
      ${p.award ? `<p class="award big">🏆 ${p.award}</p>` : ''}
      <p class="m-tagline">${p.tagline}</p>
      ${p.meta ? `<p class="muted">${p.meta}</p>` : ''}
      ${p.imgs ? `<div class="m-imgs${p.fit ? ' ' + p.fit : ''}">${p.imgs.map(s => `<img src="${s}" alt="${p.title}">`).join('')}</div>` : '<div style="height:20px"></div>'}
      ${(p.problems || p.solutions) ? `<div class="m-cols">${ul('The problem', p.problems)}${ul(p.problems ? 'What I designed' : 'What I did', p.solutions)}</div>` : ''}
      ${p.extra ? `<p class="muted" style="margin-top:22px">${p.extra}</p>` : ''}
      ${p.link ? `<a class="btn outline m-link" href="${p.link}" target="_blank" rel="noopener">${p.linkText} <span>↗</span></a>` : ''}`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.modal-x', modal).focus();
  }
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  }
  const go = id => { const p = projects.find(x => x.id === id); if (p && p.page) location.href = p.page; else openProject(id); };
  list.addEventListener('click', e => { if (e.target.closest('.ri-link')) return; const r = e.target.closest('.ri'); r && go(r.dataset.id); });
  list.addEventListener('keydown', e => { if (e.target.closest('.ri-link')) return; if (e.key === 'Enter' || e.key === ' ') { const r = e.target.closest('.ri'); if (r) { e.preventDefault(); go(r.dataset.id); } } });
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  /* accordion */
  $$('.acc-head').forEach(h => h.addEventListener('click', () => {
    const item = h.parentElement, open = !item.classList.contains('open');
    $$('.acc-item').forEach(i => { i.classList.remove('open'); $('.acc-head', i).setAttribute('aria-expanded', 'false'); });
    if (open) { item.classList.add('open'); h.setAttribute('aria-expanded', 'true'); }
  }));

  /* process: project switcher */
  const cases = {
    swagat: {
      gap: 'Hidden fees made renters distrust listings.',
      why: 'Research showed renters want real photos, honest reviews and the full price up front.',
      fix: 'The full monthly price appears before a listing opens and stays visible through booking.',
      user: 'Clarity', biz: 'More bookings'
    },
    vtiara: {
      gap: "Treatments were listed in medical terms patients don't search for.",
      why: 'Patients search by concern and want to know who will treat them.',
      fix: 'Treatments grouped by concern, specialists up front, and booking one tap away.',
      user: 'Clarity and trust', biz: 'Booked consultations'
    }
  };
  const fillCase = c => $$('#steps [data-k]').forEach(el => { el.textContent = c[el.dataset.k]; });
  fillCase(cases.swagat);
  const swBtns = $$('.switch button');
  swBtns.forEach(b => b.addEventListener('click', () => {
    if (b.classList.contains('on')) return;
    swBtns.forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    const c = cases[b.dataset.ex], els = $$('#steps [data-k]');
    els.forEach(el => el.classList.add('fade'));
    setTimeout(() => els.forEach(el => { el.textContent = c[el.dataset.k]; el.classList.remove('fade'); }), 320);
  }));

  /* process steps light up as the section scrolls in */
  const stepsEl = $('#steps'), psteps = $$('.pstep', stepsEl);
  function stepsScroll() {
    const r = stepsEl.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .82 - r.top) / (r.height * .9)));
    stepsEl.style.setProperty('--p', p.toFixed(3));
    const stacked = innerWidth <= 980;
    psteps.forEach((s, i) => s.classList.toggle('lit', reduce || (stacked ? s.getBoundingClientRect().top < vh * .85 : p >= i / psteps.length + .02)));
  }

  /* active nav link */
  const navLinks = $$('.pillnav a');
  const ids = ['home', 'journey', 'work', 'avora', 'process', 'contact'];
  function navScroll() {
    let cur = 'home';
    ids.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .4) cur = id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }

  const top = $('.top');
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { stepsScroll(); navScroll(); top.classList.toggle('scrolled', scrollY > 40); ticking = false; });
  }, { passive: true });
  addEventListener('resize', stepsScroll);
  stepsScroll(); navScroll();

  /* reveal on view */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.hero .reveal').forEach((el, i) => { if (el.classList.contains('portrait')) { el.style.transitionDelay = i * 110 + 'ms'; requestAnimationFrame(() => el.classList.add('in')); } else { el.style.animationDelay = i * 90 + 'ms'; el.classList.add('in'); } });
  $$('.reveal:not(.hero .reveal)').forEach(el => io.observe(el));
  $$('.section .h2, .section .label, .miles-head > *, .rows li, .proof .glass-card, .svc span').forEach((el, i) => {
    if (el.classList.contains('reveal')) return;
    el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el);
  });

  /* tilt: hero photo pill */
  if (!reduce && canHover) {
    const pill = $('#photoPill');
    addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      pill.style.setProperty('--mx', x * 12 + 'deg'); pill.style.setProperty('--my', -y * 9 + 'deg');
    });
  }

  /* ---------- Scroll 3D engine ---------- */
  if (!reduce) {
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const ease = t => 1 - Math.pow(1 - t, 3);
    const hero = $('.hero'), heroInner = $('.hero-inner'), heroAur = $('.hero .aurora');
    const stairs = $('#stairs'), stairSteps = $$('.step', stairs);
    const bento = $('.bento'), vcards = $$('.vcard', bento);
    const marquees = $$('.marquee');
    let lastY = scrollY, skew = 0;

    const enter = (el, span = .6) => {
      const r = el.getBoundingClientRect();
      return { r, e: clamp((innerHeight - r.top) / (innerHeight * span)) };
    };

    function frame() {
      const k = innerWidth < 720 ? .55 : 1;


      /* milestones: each step rises in turn, like climbing stairs */
      { const { e } = enter(stairs, .7);
        stairSteps.forEach((s, i) => { const t = ease(clamp(e * 1.6 - i * .2));
          s.style.transform = `perspective(1000px) translateY(${(1 - t) * 50}px) rotateX(${(1 - t) * 30 * k}deg)`;
          s.style.opacity = .1 + .9 * t; }); }

      /* bento: cards dealt in, alternating sides */
      if (bento) { const { e } = enter(bento, .75);
        vcards.forEach((c, i) => { const t = ease(clamp(e * 1.5 - i * .15)), s = i % 2 ? 1 : -1;
          c.style.transform = `perspective(1300px) translateX(${s * (1 - t) * 50 * k}px) rotateY(${-s * (1 - t) * 26 * k}deg) translateZ(${-(1 - t) * 80}px)`;
          c.style.opacity = .1 + .9 * t; }); }

      /* marquees lean with scroll speed */
      const v = scrollY - lastY; lastY = scrollY;
      skew += (clamp(-v * .35, -12, 12) - skew) * .12;
      marquees.forEach(m => m.style.transform = `skewX(${skew.toFixed(2)}deg)`);

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* theme toggles (desktop switch + mobile nav button) */
  const toggles = $$('[data-theme-toggle]');
  const sync = () => { const d = document.documentElement.dataset.scheme === 'dark'; toggles.forEach(t => t.setAttribute('aria-checked', d)); };
  const setTheme = t => { document.documentElement.dataset.scheme = t; sync(); try { localStorage.setItem('theme', t); } catch (e) {} };
  sync();
  toggles.forEach(t => t.addEventListener('click', () => setTheme(document.documentElement.dataset.scheme === 'dark' ? 'light' : 'dark')));

  /* copy email */
  const toast = $('#toast');
  const showToast = t => { toast.textContent = t; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); };
  $('#copyMail').addEventListener('click', async e => {
    const m = e.currentTarget.dataset.mail;
    try { await navigator.clipboard.writeText(m); showToast('Email copied'); }
    catch { location.href = 'mailto:' + m; }
  });

})();
