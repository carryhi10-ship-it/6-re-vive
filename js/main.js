/* ==========================================================================
   RE:VIVE × PULSEWAVE — Interactive Controller
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data Definitions (from Presentation Script Sections 1–5)
     ------------------------------------------------------------------------ */
  const MEMBERS = {
    lucy: {
      code: 'AGENT 01 // SPECIAL HEALING UNIT',
      en: 'LUCY',
      ko: '루시',
      sheet: 'assets/members/lucy-sheet.jpg',
      position: 'Leader · Main Dancer',
      hormone: '도파민 (Dopamine)',
      mbti: 'ENFJ',
      origin: '라틴어 ‘룩스(Lux)’ — 빛',
      colorVar: 'var(--c-lucy)',
      colorHex: '#ffe94a',
      colorName: 'LEMON YELLOW',
      tag: '활력 점화기',
      desc: '빛을 뜻하는 라틴어 ‘룩스(Lux)’에서 이름을 땄고, 레몬 옐로우 컬러와 도파민을 담당합니다. ENFJ 성향으로 지친 사람들에게 가장 먼저 텐션을 불어넣는 활력 점화기 역할입니다.'
    },
    sero: {
      code: 'AGENT 02 // SPECIAL HEALING UNIT',
      en: 'SERO',
      ko: '세로',
      sheet: 'assets/members/sero-sheet.jpg',
      position: 'Main Vocal',
      hormone: '세로토닌 (Serotonin)',
      mbti: 'INFJ',
      origin: '정서적 안정을 돕는 세로토닌(Serotonin)',
      colorVar: 'var(--c-sero)',
      colorHex: '#7ce3ff',
      colorName: 'ICE BLUE',
      tag: '정서 안정 치유자',
      desc: '정서적 안정을 돕는 세로토닌에서 착안했으며, 아이스 블루 컬러를 상징합니다. INFJ 성향으로 불안과 스트레스를 완화하고 고민을 차분히 들어주는 정서 안정 치유자입니다.'
    },
    rion: {
      code: 'AGENT 03 // SPECIAL HEALING UNIT',
      en: 'RION',
      ko: '리온',
      sheet: 'assets/members/rion-sheet.jpg',
      position: 'Main Rapper',
      hormone: '엔도르핀 (Endorphin)',
      mbti: 'ESTP',
      origin: '스위치를 다시 켠다는 ‘Re-ON’',
      colorVar: 'var(--c-rion)',
      colorHex: '#ff4d5a',
      colorName: 'CORAL RED',
      tag: '행동파 스트레스 해소 담당',
      desc: '스위치를 다시 켠다는 ‘Re-ON’의 의미를 담았으며, 강렬한 코랄 레드 컬러와 엔도르핀을 담당합니다. ESTP 성향으로 답답한 마음을 속 시원하게 풀어주는 행동파 스트레스 해소 담당입니다.'
    },
    joy: {
      code: 'AGENT 04 // SPECIAL HEALING UNIT',
      en: 'JOY',
      ko: '조이',
      sheet: 'assets/members/joy-sheet.jpg',
      position: 'Sub Vocal · Maknae',
      hormone: '옥시토신 (Oxytocin)',
      mbti: 'ENFP',
      origin: '설렘과 유대감의 기쁨 ‘JOY’',
      colorVar: 'var(--c-joy)',
      colorHex: '#5bffb8',
      colorName: 'MINT GREEN',
      tag: '호기심 많은 4차원 막내',
      desc: '설렘과 유대감의 호르몬 옥시토신과 청량한 민트 그린 컬러를 담당합니다. ENFP 성향으로 일상의 소소한 행복을 발견해 감성 멜로디로 풀어내는 호기심 많은 4차원 막내입니다.'
    }
  };

  const FILMS = {
    teaser: {
      src: 'assets/video/teaser.mp4',
      code: 'CHANNEL 01 // TEASER',
      duration: 'RUNTIME 00:15',
      title: '〈COLOR RUSH〉 OFFICIAL TEASER',
      desc: '2099년의 긴급 구조 신호와 네 요원의 시공간 이동을 담은 티저 영상',
      pathHint: 'READY FOR FILE: assets/video/teaser.mp4'
    },
    mv: {
      src: 'assets/video/mv.mp4',
      code: 'CHANNEL 02 // MUSIC VIDEO',
      duration: 'RUNTIME 01:35',
      title: '〈COLOR RUSH〉 OFFICIAL MUSIC VIDEO',
      desc: '네 요원의 퍼포먼스와 각자의 컬러 에너지로 활력의 파동을 일으키는 여정',
      pathHint: 'READY FOR FILE: assets/video/mv.mp4'
    }
  };

  const SNS_POSTS = [
    {
      code: 'TEASER 01 // EMERGENCY OBJECT',
      title: '붉은 경고등 오브제 티저',
      caption: '⚠️ WARNING → EMOTION LEVEL 0.1% → CRITICAL: EMOTION DEPLETION [SYSTEM SIGNAL DETECTED] 2099 → 2026 · 2026.12.18 Coming soon...',
      desc: '감정 고갈 수치(0.1%)를 알리는 붉은 경고등 오브제 티저로, 감정이 사라진 2099년 미래에서 2026년 현대인에게 보낸 다급한 구조 신호를 직관적으로 시각화했습니다.',
      img: 'assets/sns/teaser-01.jpeg',
      shortLabel: 'WARNING'
    },
    {
      code: 'TEASER 02 // ALBUM CONCEPT',
      title: '〈COLOR RUSH〉 CD 티저',
      caption: 'RE:VIVE 1st Single <COLOR RUSH> · 2026.12.18 6PM (KST) · [PROJECT: 2099 CITY LIGHT-UP] EMOTION ON // COLOR RUSH ⚡',
      desc: '네 멤버의 시그니처 컬러(레몬 옐로우·아이스 블루·코랄 레드·민트 그린)가 소용돌이치는 〈COLOR RUSH〉 투명 주얼 케이스 CD 오브제로 데뷔 앨범의 컨셉을 미리 보여주었습니다.',
      img: 'assets/sns/teaser-02.jpeg',
      shortLabel: 'COLOR CD'
    },
    {
      code: 'TEASER 03 // EMOTION DEVICE',
      title: '감정 디바이스 키링 티저',
      caption: 'PULSEWAVE // MODEL: 4-EMOTION · RE:VIVE · EMOTION ON // COLOR RUSH [READY]',
      desc: '네 가지 컬러 버튼과 심전도 파형이 담긴 감정 디바이스 키링 티저로, AI 멘탈 헬스케어 기업 펄스웨이브의 브랜드 정체성과 4인 4색 호르몬 설정을 굿즈 형태의 오브제로 풀어냈습니다.',
      img: 'assets/sns/teaser-03.jpeg',
      shortLabel: 'KEYRING'
    },
    {
      code: 'TEASER 04 // MV BEHIND CUT',
      title: '도시 옥상 비하인드 컷',
      caption: 'RE:VIVE 1st Single <COLOR RUSH> · 2026.12.18 6PM (KST) · [MV BEHIND // SCENE #01] EMOTION ON // COLOR RUSH ⚡',
      desc: '밤의 도시 옥상 위에서 네 멤버가 빛의 파동을 모으는 뮤직비디오 비하인드 컷으로, 〈COLOR RUSH〉 발매 직전의 기대감을 최고조로 끌어올렸습니다.',
      img: 'assets/sns/teaser-04.jpeg',
      shortLabel: 'BEHIND'
    }
  ];

  /* ========================================================================
     〈COLOR RUSH〉 공식 가사 데이터 (가사.docx 원고 기준)
     part 값: 'lucy' | 'sero' | 'rion' | 'joy' | 'all'
     ======================================================================== */
  const LYRICS_DATA = [
    {
      section: '[INTRO — ALL]',
      lines: [
        { part: 'all', text: 'R-r-revive, wake up the sky' },
        { part: 'all', text: 'C-c-color rush, ready to fly (let’s go)' }
      ]
    },
    {
      section: '[VERSE 1 — JOY]',
      lines: [
        { part: 'joy', text: '잠든 도시 위 잿빛 먼지 톡 털어내고 (톡톡)' },
        { part: 'joy', text: '무표정한 거리마다 컬러를 켜 like hello' },
        { part: 'joy', text: 'Tick-tock 지루한 흑백의 페이지 넘겨' },
        { part: 'joy', text: '우리 넷이 밟는 스텝마다 빛이 번져' }
      ]
    },
    {
      section: '[VERSE 1 — LUCY]',
      lines: [
        { part: 'lucy', text: '눈을 떠봐 지금 이 순간이 signal' },
        { part: 'lucy', text: '회색빛 벽을 뚫고 터져 나온 prism' },
        { part: 'lucy', text: '망설이지 마 심장이 뛰는 템포로' },
        { part: 'lucy', text: '멈춰 있던 세상에 불을 지펴, ready, go (go)' }
      ]
    },
    {
      section: '[PRE-CHORUS — SERO]',
      lines: [
        { part: 'sero', text: '차가운 바람 속에 식어 가던 꿈' },
        { part: 'sero', text: '어둠 끝에서 들려온 너의 숨' },
        { part: 'sero', text: '이제 내가 너의 눈동자에' },
        { part: 'sero', text: '가장 눈부신 계절을 채워 줄게 (ooh-ooh)' }
      ]
    },
    {
      section: '[CHORUS — ALL]',
      lines: [
        { part: 'all', text: 'We got that color rush, 물들여 지금 (right now)' },
        { part: 'all', text: '흑백을 지워버릴 vivid explosion' },
        { part: 'all', text: '터져 나와, feel the rush, 심장이 뛰는 소리' },
        { part: 'all', text: '하나둘씩 피어나, RE:VIVE the story' },
        { part: 'all', text: 'Pa-pa-paint the sky, red, gold, and blue' },
        { part: 'all', text: '온 세상이 빛나, because of you (color rush)' },
        { part: 'all', text: 'C-c-color rush, c-c-color rush' }
      ]
    },
    {
      section: '[FINAL CHORUS — ALL]',
      lines: [
        { part: 'all', text: 'We got that color rush, 물들여 지금 (right now)' },
        { part: 'all', text: '흑백을 지워버릴 vivid explosion' },
        { part: 'all', text: '터져 나와, feel the rush, 심장이 뛰는 소리' },
        { part: 'all', text: '하나둘씩 피어나, RE:VIVE the story' },
        { part: 'all', text: 'Pa-pa-paint the sky, red, gold, and blue' },
        { part: 'all', text: '온 세상이 빛나, because of you (yeah, yeah)' },
        { part: 'all', text: 'C-c-color rush, c-c-color rush' }
      ]
    },
    {
      section: '[OUTRO — JOY & ALL]',
      lines: [
        { part: 'joy', text: '회색 빛은 bye-bye (bye-bye)' },
        { part: 'joy', text: '다 같이 소리쳐, RE:VIVE (hey)' },
        { part: 'all', text: 'C-c-color, c-c-color rush' }
      ]
    }
  ];

  let activeMemberKey = 'lucy';
  let pulseBoost = 0;

  /* ------------------------------------------------------------------------
     2. Auto-detect Real Images (Graceful Fallback to Minimalist Placeholders)
     ------------------------------------------------------------------------ */
  function initImageSlots() {
    const imgs = document.querySelectorAll('.slot-img');
    imgs.forEach((img) => {
      const container = img.parentElement;
      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          container.classList.remove('img-missing');
          container.classList.add('has-image');
        }
      };
      const markMissing = () => {
        container.classList.remove('has-image');
        container.classList.add('img-missing');
      };

      img.addEventListener('load', markLoaded);
      img.addEventListener('error', markMissing);

      if (img.complete) {
        if (img.naturalWidth > 0) markLoaded();
        else markMissing();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Monochrome 2099 ↔ Color Rush 2026 Toggle
     ------------------------------------------------------------------------ */
  function initModeToggle() {
    const btn = document.getElementById('colorRushToggle');
    const label = document.getElementById('modeLabel');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isRush = document.body.classList.toggle('mode-rush');
      document.body.classList.toggle('mode-mono', !isRush);
      btn.setAttribute('aria-pressed', String(isRush));
      if (label) {
        label.textContent = isRush ? '2099 MONO' : 'COLOR RUSH';
      }
      pulseBoost = 1;
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const menuBtn = document.getElementById('menuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (!menuBtn || !drawer) return;

    const toggle = (forceState) => {
      const next = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('open');
      drawer.classList.toggle('open', next);
      drawer.setAttribute('aria-hidden', String(!next));
      menuBtn.setAttribute('aria-expanded', String(next));
      document.body.style.overflow = next ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => toggle());
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggle(false));
    });
  }

  /* ------------------------------------------------------------------------
     5. Hero Live ECG Heartbeat Waveform Canvas
     ------------------------------------------------------------------------ */
  function initPulseCanvas() {
    const canvas = document.getElementById('heroPulseCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const midY = height / 2;

    let phase = 0;

    // Minimalist ECG impulse shape
    function ecgSample(t) {
      const x = ((t % 1) + 1) % 1;
      if (x > 0.14 && x < 0.22) {
        return -Math.sin(((x - 0.14) / 0.08) * Math.PI) * 3.5;
      }
      if (x >= 0.27 && x < 0.30) {
        return ((x - 0.27) / 0.03) * 5;
      }
      if (x >= 0.30 && x < 0.34) {
        return 5 - ((x - 0.30) / 0.04) * 23;
      }
      if (x >= 0.34 && x < 0.38) {
        return -18 + ((x - 0.34) / 0.04) * 26;
      }
      if (x >= 0.38 && x < 0.41) {
        return 8 - ((x - 0.38) / 0.03) * 8;
      }
      if (x > 0.48 && x < 0.60) {
        return -Math.sin(((x - 0.48) / 0.12) * Math.PI) * 5.5;
      }
      return 0;
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Baseline hairline
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      // Waveform stroke
      const isRush = document.body.classList.contains('mode-rush');
      const strokeColor = isRush ? MEMBERS[activeMemberKey].colorHex : '#ffffff';
      const ampScale = 1 + pulseBoost * 0.32;

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      for (let px = 0; px < width; px += 2) {
        const t = (px / 140) - phase;
        const y = midY + ecgSample(t) * ampScale;
        if (px === 0) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.stroke();

      phase += 0.0085 + pulseBoost * 0.012;
      pulseBoost *= 0.94;
      requestAnimationFrame(draw);
    }

    draw();
  }

  /* ------------------------------------------------------------------------
     6. Interactive ECHO Resonance Counter
     ------------------------------------------------------------------------ */
  function initEchoButton() {
    const btn = document.getElementById('echoBtn');
    const countEl = document.getElementById('echoCount');
    if (!btn || !countEl) return;

    let count = 2026;
    btn.addEventListener('click', () => {
      count += 1;
      countEl.textContent = count.toLocaleString('en-US');
      pulseBoost = 1;
      btn.classList.add('pulsing');
      setTimeout(() => btn.classList.remove('pulsing'), 260);
    });
  }

  /* ------------------------------------------------------------------------
     7. Screening Room — Teaser & MV Switcher
     ------------------------------------------------------------------------ */
  function initFilmSwitcher() {
    const tabs = document.querySelectorAll('.film-tab');
    const frame = document.getElementById('cinemaFrame');
    const player = document.getElementById('filmPlayer');
    const source = document.getElementById('filmSource');

    const standbyCode = document.getElementById('standbyCode');
    const standbyDuration = document.getElementById('standbyDuration');
    const standbyTitle = document.getElementById('standbyTitle');
    const standbyDesc = document.getElementById('standbyDesc');
    const standbyPath = document.getElementById('standbyPath');

    if (!frame || !player || !source) return;

    function loadFilm(key) {
      const data = FILMS[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t.dataset.film === key;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      standbyCode.textContent = data.code;
      standbyDuration.textContent = data.duration;
      standbyTitle.textContent = data.title;
      standbyDesc.textContent = data.desc;
      standbyPath.textContent = data.pathHint;

      frame.classList.remove('has-video');
      player.pause();
      source.src = data.src;
      player.load();
    }

    player.addEventListener('loadedmetadata', () => {
      if (player.videoWidth > 0) {
        frame.classList.add('has-video');
      }
    });

    player.addEventListener('error', () => {
      frame.classList.remove('has-video');
    });

    source.addEventListener('error', () => {
      frame.classList.remove('has-video');
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => loadFilm(tab.dataset.film));
    });

    // Initial check (start with Teaser -> MV flow)
    loadFilm('teaser');
    if (player.readyState >= 1 && player.videoWidth > 0) {
      frame.classList.add('has-video');
    }
  }

  /* ------------------------------------------------------------------------
     8. 4-Member Agent Dossier Switcher
     ------------------------------------------------------------------------ */
  function initMemberRoster() {
    const cards = document.querySelectorAll('.agent-card');
    const jumpChips = document.querySelectorAll('[data-member-jump]');
    const panel = document.getElementById('dossierPanel');

    const fields = {
      code: document.getElementById('dossierCode'),
      en: document.getElementById('dossierEn'),
      ko: document.getElementById('dossierKo'),
      colorName: document.getElementById('dossierColorName'),
      position: document.getElementById('dossierPosition'),
      hormone: document.getElementById('dossierHormone'),
      mbti: document.getElementById('dossierMbti'),
      origin: document.getElementById('dossierOrigin'),
      tag: document.getElementById('dossierTag'),
      desc: document.getElementById('dossierDesc'),
      sheetMedia: document.getElementById('dossierSheetMedia'),
      sheetImg: document.getElementById('dossierSheetImg'),
      sheetFile: document.getElementById('dossierSheetFile'),
      sheetFallback: document.getElementById('dossierSheetFallback'),
      sheetHint: document.getElementById('dossierSheetHint')
    };

    if (!panel) return;

    function selectMember(key) {
      const m = MEMBERS[key];
      if (!m) return;
      activeMemberKey = key;
      pulseBoost = 0.7;

      cards.forEach((c) => {
        c.classList.toggle('active', c.dataset.member === key);
      });

      panel.style.setProperty('--agent-color', m.colorVar);
      fields.code.textContent = m.code;
      fields.en.textContent = m.en;
      fields.ko.textContent = m.ko;
      fields.colorName.textContent = m.colorName;
      fields.position.textContent = m.position;
      fields.hormone.textContent = m.hormone;
      fields.mbti.textContent = m.mbti;
      fields.origin.textContent = m.origin;
      fields.tag.textContent = m.tag;
      fields.desc.textContent = m.desc;

      if (fields.sheetMedia && fields.sheetImg) {
        fields.sheetMedia.classList.remove('has-image', 'img-missing');
        fields.sheetFile.textContent = m.sheet;
        fields.sheetFallback.textContent = m.en;
        fields.sheetHint.textContent = m.sheet;
        fields.sheetImg.alt = `${m.en} 정면 및 측면 캐릭터 시트`;
        fields.sheetImg.src = m.sheet;
        if (fields.sheetImg.complete && fields.sheetImg.naturalWidth > 0) {
          fields.sheetMedia.classList.add('has-image');
        }
      }
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => selectMember(card.dataset.member));
    });

    jumpChips.forEach((chip) => {
      chip.addEventListener('click', () => selectMember(chip.dataset.memberJump));
    });
  }

  /* ------------------------------------------------------------------------
     9. SNS Archive Lightbox Modal
     ------------------------------------------------------------------------ */
  function initSnsModal() {
    const cards = document.querySelectorAll('.sns-card');
    const backdrop = document.getElementById('snsModal');
    const closeBtn = document.getElementById('modalClose');
    const modalMedia = document.getElementById('modalMedia');
    const modalCode = document.getElementById('modalCode');
    const modalTitle = document.getElementById('modalTitle');
    const modalCaption = document.getElementById('modalCaption');
    const modalDesc = document.getElementById('modalDesc');

    if (!backdrop) return;

    function openModal(index) {
      const post = SNS_POSTS[index];
      if (!post) return;

      modalCode.textContent = post.code;
      modalTitle.textContent = post.title;
      modalCaption.textContent = post.caption;
      modalDesc.textContent = post.desc;

      // Render image with seamless fallback
      modalMedia.className = 'modal-media';
      modalMedia.innerHTML = `
        <img src="${post.img}" alt="${post.title}" class="slot-img" />
        <div class="slot-placeholder">
          <span class="ph-num">${post.code.split(' // ')[0]}</span>
          <span class="ph-initial">${post.shortLabel}</span>
          <span class="ph-file">${post.img}</span>
        </div>
      `;

      const img = modalMedia.querySelector('img');
      img.addEventListener('load', () => {
        if (img.naturalWidth > 0) {
          modalMedia.classList.remove('img-missing');
          modalMedia.classList.add('has-image');
        }
      });
      img.addEventListener('error', () => {
        modalMedia.classList.remove('has-image');
        modalMedia.classList.add('img-missing');
      });

      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => openModal(Number(card.dataset.sns)));
    });

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Scroll Reveal & Active Nav Link Observer
     ------------------------------------------------------------------------ */
  function initScrollObservers() {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObs.observe(el));

      // Active navigation highlight
      const navLinks = document.querySelectorAll('.main-nav a');
      const sections = document.querySelectorAll('section[id]');
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((s) => navObs.observe(s));
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }
  }

  /* ------------------------------------------------------------------------
     7B. Lyrics Sheet Renderer & Member Part Filter + Minimal Audio Player
     ------------------------------------------------------------------------ */
  function initLyrics() {
    const sheet = document.getElementById('lyricsSheet');
    const filterBtns = document.querySelectorAll('.part-btn');
    const filterCount = document.getElementById('partFilterCount');
    if (!sheet) return;

    const partLabelMap = {
      all: 'ALL',
      lucy: 'LUCY',
      sero: 'SERO',
      rion: 'RION',
      joy: 'JOY'
    };

    const partColorMap = {
      all: '#ffffff',
      lucy: 'var(--c-lucy)',
      sero: 'var(--c-sero)',
      rion: 'var(--c-rion)',
      joy: 'var(--c-joy)'
    };

    // Build editorial lyrics DOM
    const noticeHtml = `
      <div class="lyrics-notice">
        <span class="mono-label">OFFICIAL LYRICS // 〈COLOR RUSH〉</span>
        <span class="mono-label">1ST SINGLE · 01:31</span>
      </div>
    `;

    const stanzasHtml = LYRICS_DATA.map((block) => {
      const linesHtml = block.lines
        .map((line) => {
          const color = partColorMap[line.part] || '#ffffff';
          const label = partLabelMap[line.part] || 'ALL';
          return `
            <div class="lyric-line" data-part="${line.part}" style="--part-color: ${color}">
              <span class="lyric-part-tag">
                <i class="lyric-part-dot" aria-hidden="true"></i>
                ${label}
              </span>
              <p class="lyric-text">${line.text}</p>
            </div>
          `;
        })
        .join('');

      return `
        <div class="lyrics-stanza">
          <span class="stanza-label">${block.section}</span>
          <div class="lyric-lines">${linesHtml}</div>
        </div>
      `;
    }).join('');

    sheet.innerHTML = noticeHtml + stanzasHtml;

    const allLines = sheet.querySelectorAll('.lyric-line');

    function applyFilter(partKey) {
      filterBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.part === partKey);
      });

      if (partKey === 'all') {
        sheet.classList.remove('is-filtered');
        allLines.forEach((l) => l.classList.remove('match'));
        if (filterCount) filterCount.textContent = 'ALL PARTS';
        return;
      }

      sheet.classList.add('is-filtered');
      let matched = 0;
      allLines.forEach((l) => {
        const isMatch = l.dataset.part === partKey || l.dataset.part === 'all';
        l.classList.toggle('match', isMatch);
        if (isMatch) matched += 1;
      });
      if (filterCount) {
        filterCount.textContent = `${partLabelMap[partKey]} · ${matched} LINES`;
      }
      pulseBoost = 0.6;
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.part));
    });
  }

  function initAudioPlayer() {
    const audio = document.getElementById('trackAudio');
    const playBtn = document.getElementById('audioPlayBtn');
    const playIcon = document.getElementById('audioPlayIcon');
    const statusLabel = document.getElementById('audioStatusLabel');
    const timeLabel = document.getElementById('audioTime');
    const rail = document.getElementById('audioRail');
    const fill = document.getElementById('audioFill');

    if (!audio || !playBtn) return;

    const fmt = (sec) => {
      if (!Number.isFinite(sec)) return '00:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const markReady = () => {
      playBtn.disabled = false;
      if (audio.paused) {
        statusLabel.textContent = 'READY // COLOR RUSH';
      }
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        timeLabel.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
      }
    };

    audio.addEventListener('loadedmetadata', markReady);
    audio.addEventListener('canplay', markReady);
    if (audio.readyState >= 1) {
      markReady();
    }

    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      fill.style.width = `${pct}%`;
      timeLabel.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
    });

    audio.addEventListener('ended', () => {
      playIcon.textContent = '▶';
      fill.style.width = '0%';
    });

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play();
        playIcon.textContent = '❚❚';
        statusLabel.textContent = 'PLAYING // COLOR RUSH';
        pulseBoost = 0.8;
      } else {
        audio.pause();
        playIcon.textContent = '▶';
        statusLabel.textContent = 'PAUSED // COLOR RUSH';
      }
    });

    rail.addEventListener('click', (e) => {
      if (playBtn.disabled || !audio.duration) return;
      const rect = rail.getBoundingClientRect();
      const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      audio.currentTime = ratio * audio.duration;
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initImageSlots();
    initModeToggle();
    initMobileNav();
    initPulseCanvas();
    initEchoButton();
    initFilmSwitcher();
    initLyrics();
    initAudioPlayer();
    initMemberRoster();
    initSnsModal();
    initScrollObservers();
  });
})();
