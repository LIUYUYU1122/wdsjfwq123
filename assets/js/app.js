/**
 * 梅零月珏 · 纯静态宣传页脚本
 *
 * 这个文件只负责页面效果，不联网、不登录、不读写数据库：
 * - 粒子背景
 * - 导航栏 / 手机菜单
 * - 滚动入场动画
 * - 图片放大
 * - 一键复制 IP / QQ
 * - 背景音乐开关
 * - 宣传片播放
 *
 * 【重要修改开关】
 * 放入音乐后，把 HAS_AUDIO 改成 true。
 * 放入视频后，把 HAS_VIDEO 改成 true。
 * 如果希望尝试自动播放音乐，把 AUTO_PLAY_MUSIC 改成 true。
 */
(function () {
  'use strict';

  const HAS_AUDIO = true;
  const HAS_VIDEO = true;
  const AUTO_PLAY_MUSIC = true;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('js');

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  let toastTimer = 0;
  let lastLightboxTrigger = null;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  function init() {
    setYear();
    setupHeader();
    setupNavigation();
    setupReveals();
    setupParticles();
    setupCopyButtons();
    setupLyrics();
    setupMusic();
    setupVideo();
    setupLightbox();
    setActiveNav('home');
  }

  /* ---------- 年份 ---------- */
  function setYear() {
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- 顶部导航 ---------- */
  function setupHeader() {
    const header = $('#siteHeader');
    if (!header) return;

    let ticking = false;
    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 16);
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  function setupNavigation() {
    const toggle = $('#menuToggle');
    const nav = $('#mainNav');

    if (toggle) {
      toggle.addEventListener('click', () => {
        const open = document.body.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
      });
    }

    if (nav) {
      $$('.nav-link', nav).forEach((link) => {
        link.addEventListener('click', () => closeNav());
      });
    }

    document.addEventListener('click', (event) => {
      if (!document.body.classList.contains('nav-open')) return;
      if (event.target.closest('.nav-shell')) return;
      closeNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeNav();
        closeLightbox();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeNav();
    });

    setupScrollSpy();
  }

  function closeNav() {
    document.body.classList.remove('nav-open');
    const toggle = $('#menuToggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '打开导航菜单');
    }
  }

  function setupScrollSpy() {
    const sections = $$('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveNav(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.15, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function setActiveNav(id) {
    $$('.nav-link').forEach((link) => {
      const active = link.dataset.nav === id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  /* ---------- 滚动入场 ---------- */
  function setupReveals() {
    const nodes = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.08 }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  /* ---------- 粒子 ---------- */
  function setupParticles() {
    if (reduceMotion) return;

    const canvas = $('#particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let raf = 0;
    let lastTime = 0;
    const colors = [
      { fill: 'rgba(178, 91, 110,', chance: 0.42 },
      { fill: 'rgba(82, 143, 130,', chance: 0.4 },
      { fill: 'rgba(185, 138, 75,', chance: 0.18 }
    ];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function pickColor() {
      const value = Math.random();
      let total = 0;
      for (const color of colors) {
        total += color.chance;
        if (value <= total) return color.fill;
      }
      return colors[0].fill;
    }

    function createParticles() {
      const count = width < 620 ? 14 : width < 1200 ? 24 : 36;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1.3 + Math.random() * 2.7,
        speed: 0.06 + Math.random() * 0.15,
        drift: (Math.random() - 0.5) * 0.12,
        alpha: 0.08 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.006,
        petal: Math.random() > 0.54,
        color: pickColor()
      }));
    }

    function draw(time) {
      raf = requestAnimationFrame(draw);
      if (time - lastTime < 40) return;
      lastTime = time;

      ctx.clearRect(0, 0, width, height);
      for (const particle of particles) {
        particle.y -= particle.speed;
        particle.x += particle.drift;
        particle.rotation += particle.spin;

        if (particle.y < -14) {
          particle.y = height + 10;
          particle.x = Math.random() * width;
        }
        if (particle.x < -14) particle.x = width + 10;
        if (particle.x > width + 14) particle.x = -10;

        const twinkle = 0.45 + Math.sin(time * 0.0011 + particle.phase) * 0.35;
        const alpha = Math.max(0.025, particle.alpha * twinkle);

        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        ctx.fillStyle = `${particle.color}${alpha.toFixed(3)})`;

        if (particle.petal) {
          ctx.beginPath();
          ctx.ellipse(0, 0, particle.size * 1.6, particle.size * 0.7, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
        }
        ctx.restore();
      }
    }

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        lastTime = 0;
        raf = requestAnimationFrame(draw);
      }
    });
  }

  /* ---------- 一键复制 ---------- */
  function setupCopyButtons() {
    $$('[data-copy-target]').forEach((button) => {
      button.addEventListener('click', async () => {
        const target = document.getElementById(button.dataset.copyTarget);
        if (!target) return;
        const text = target.textContent.trim();
        const copied = await copyText(text);
        if (copied) showToast(`已复制：${text}`);
        else showToast('复制失败，请手动选中文字复制', true);
      });
    });
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      /* 继续尝试旧方案 */
    }

    try {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const success = document.execCommand('copy');
      field.remove();
      return success;
    } catch {
      return false;
    }
  }

  /* ---------- 动态歌词 ---------- */
  function setupLyrics() {
    if (!HAS_AUDIO) return;

    const audio = $('#bgm');
    const box = $('#lyrics');
    const currentEl = $('#lyricCurrent');
    const nextEl = $('#lyricNext');
    const data = $('#lrcData');
    if (!audio || !box || !currentEl || !nextEl || !data) return;

    const lines = parseLrc(data.textContent || '');
    if (!lines.length) return;

    let currentIndex = -1;

    function setLine(index) {
      if (index === currentIndex) return;
      currentIndex = index;
      if (index < 0) {
        box.classList.remove('is-visible');
        document.body.classList.remove('lyrics-active');
        return;
      }

      const line = lines[index];
      const next = lines[index + 1];
      currentEl.textContent = line.text;
      nextEl.textContent = next ? next.text : '';
      box.classList.add('is-visible');
      document.body.classList.add('lyrics-active');

      if (!reduceMotion && currentEl.animate) {
        if (currentEl.getAnimations) {
          currentEl.getAnimations().forEach((animation) => animation.cancel());
        }
        currentEl.animate(
          [
            { opacity: 0, transform: 'translateY(7px)', filter: 'blur(5px)' },
            { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
          ],
          { duration: 650, easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)' }
        );
      }
    }

    function update() {
      if (audio.paused || audio.ended) {
        setLine(-1);
        return;
      }

      const time = audio.currentTime + 0.12;
      let index = -1;
      for (let i = 0; i < lines.length; i += 1) {
        if (lines[i].time <= time) index = i;
        else break;
      }
      setLine(index);
    }

    audio.addEventListener('timeupdate', update);
    audio.addEventListener('seeked', update);
    audio.addEventListener('play', update);
    audio.addEventListener('pause', () => setLine(-1));
    audio.addEventListener('ended', () => setLine(-1));
  }

  function parseLrc(raw) {
    const text = String(raw || '').replace(/^\uFEFF/, '').replace(/\r/g, '');
    const offsetMatch = text.match(/\[offset:\s*([+-]?\d+)\s*\]/i);
    const offset = offsetMatch ? Number(offsetMatch[1]) / 1000 : 0;
    const lines = [];

    for (const rawLine of text.split('\n')) {
      const stamps = [
        ...rawLine.matchAll(/\[(\d{1,3}):([0-5]?\d)(?:[.:](\d{1,3}))?\]/g)
      ];
      if (!stamps.length) continue;

      const content = rawLine.replace(/\[[^\]]*\]/g, '').trim();
      if (!content) continue;

      for (const stamp of stamps) {
        const minutes = Number(stamp[1]);
        const seconds = Number(stamp[2]);
        const fraction = stamp[3] || '';
        const milliseconds = fraction
          ? Number((fraction + '000').slice(0, 3)) / 1000
          : 0;
        lines.push({
          time: minutes * 60 + seconds + milliseconds + offset,
          text: content
        });
      }
    }

    return lines.sort((a, b) => a.time - b.time);
  }

  /* ---------- 背景音乐 ---------- */
  function setupMusic() {
    const audio = $('#bgm');
    const button = $('#musicToggle');
    const label = $('#musicLabel');
    if (!audio || !button) return;

    audio.volume = 0.32;

    const sync = (playing) => {
      button.classList.toggle('is-playing', playing);
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', playing ? '暂停背景音乐' : '开启背景音乐');
      if (label) label.textContent = playing ? '暂停' : '音乐';
    };

    button.addEventListener('click', async () => {
      if (!HAS_AUDIO) {
        showToast('还没有添加背景音乐。请把 bgm.mp3 放进 assets/audio/，再把 app.js 顶部的 HAS_AUDIO 改成 true。');
        return;
      }

      if (!audio.paused) {
        audio.pause();
        sync(false);
        return;
      }

      try {
        await audio.play();
        sync(true);
      } catch {
        sync(false);
        showToast('音乐暂时无法播放。请确认 assets/audio/bgm.mp3 存在，或浏览器允许播放音频。', true);
      }
    });

    audio.addEventListener('play', () => sync(true));
    audio.addEventListener('pause', () => sync(false));
    audio.addEventListener('ended', () => sync(false));

    if (HAS_AUDIO && AUTO_PLAY_MUSIC) {
      audio.play().then(() => sync(true)).catch(() => sync(false));
    }
  }

  /* ---------- 宣传片 ---------- */
  function setupVideo() {
    const video = $('#guildVideo');
    const overlay = $('#videoOverlay');
    if (!video || !overlay) return;

    const play = async () => {
      if (!HAS_VIDEO) {
        showToast('还没有添加宣传片。请把 guild-tour.mp4 放进 assets/video/，再把 app.js 顶部的 HAS_VIDEO 改成 true。');
        return;
      }

      try {
        await video.play();
        video.controls = true;
        overlay.classList.add('is-hidden');
      } catch {
        showToast('视频暂时无法播放。请确认 assets/video/guild-tour.mp4 存在且为 MP4 格式。', true);
      }
    };

    overlay.addEventListener('click', play);
    video.addEventListener('playing', () => {
      video.controls = true;
      overlay.classList.add('is-hidden');
    });
  }

  /* ---------- 图片放大 ---------- */
  function setupLightbox() {
    const lightbox = $('#lightbox');
    if (!lightbox) return;

    $$('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(trigger));
    });

    $$('[data-close-lightbox]').forEach((button) => {
      button.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  function openLightbox(trigger) {
    const lightbox = $('#lightbox');
    const image = $('#lightboxImage');
    const caption = $('#lightboxCaption');
    if (!lightbox || !image || !caption) return;

    lastLightboxTrigger = trigger;
    image.src = trigger.dataset.lightbox;
    image.alt = trigger.dataset.caption || '公会建筑图片';
    caption.textContent = trigger.dataset.caption || '';
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    const close = lightbox.querySelector('.lightbox__close');
    if (close) close.focus();
  }

  function closeLightbox() {
    const lightbox = $('#lightbox');
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastLightboxTrigger) lastLightboxTrigger.focus();
  }

  /* ---------- 提示 ---------- */
  function showToast(message, isError = false) {
    const toast = $('#toast');
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.toggle('is-error', Boolean(isError));
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 4200);
  }
})();
