/* =============================================
   MIDNIGHT LOVE ROMANCE - script.js
   Happy Girlfriend Day Sayanggkuu ❤️
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ===================== CONFIGURATION =====================
  const CONFIG = {
    girlfriendDay: new Date('2026-02-02T00:00:00'),
    coupleName: 'Sayanggkuu ❤️',
    letterText: `Sayanggkuu yang paling spesial,

Di antara jutaan bintang di langit malam, aku tetap memilih kamu. Setiap detik bersamamu adalah keajaiban yang tak pernah bosan aku syukuri.

Kamu adalah bulan yang menerangi malam-malam gelapku, bintang yang paling terang di langit hatiku, dan alasan mengapa setiap hari terasa begitu indah.

Selamat Hari Girlfriend Day, cintaku. Terima kasih sudah menjadi bagian terindah dalam hidupku. Aku mencintaimu lebih dari keseluruhan bintang di alam semesta.

Sampai jumpa di mimpi indahmu nanti,

Dari yang selalu menyayangimu 💕`,
    letterDate: '1 Agustus 2026',
    galleryImages: [
      { src: 'images/foto1.jpeg', caption: 'Bersamamu, malam menjadi indah ✨' },
      { src: 'images/anda1.jpeg', caption: 'Cahaya matamu, galaksiku 🌙' },
      { src: 'images/anda2.jpeg', caption: 'Di bawah bintang yang sama 🌟' },
      { src: 'images/anda3.jpeg', caption: 'Selamanya milikmu 💕' },
      { src: 'images/anda4.jpeg', caption: 'Cinta dalam setiap detik ⏳' },
      { src: 'images/anda5.jpeg', caption: 'Kesayangan pinkiii 💕' }
    ],
    songTitle: 'Love You Like a Love Song',
    songArtist: 'Untukmu Sayang 💕',
    floatingElements: {
      fireflyInterval: 3000,
      heartInterval: 4000,
      sparkleInterval: 2000,
      shootingStarInterval: 8000
    }
  };

  // ===================== STATE =====================
  const state = {
    isPlaying: false,
    audioContext: null,
    audioGain: null,
    audioOscillator: null,
    audioAnalyser: null,
    isHugActive: false,
    letterTyped: false,
    currentTime: 0,
    duration: 180 // 3 minutes simulated
  };

  // ===================== DOM REFS =====================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const dom = {
    loading: $('#loading-screen'),
    body: document.body,
    nav: document.querySelector('nav'),
    navToggle: $('.nav-toggle'),
    navLinks: $('.nav-links'),
    counterDays: $('#counter-days'),
    counterHours: $('#counter-hours'),
    counterMinutes: $('#counter-minutes'),
    counterSeconds: $('#counter-seconds'),
    letterText: $('.letter-text'),
    galleryGrid: $('.gallery-grid'),
    lightbox: $('.lightbox'),
    lightboxImg: $('.lightbox img'),
    lightboxCaption: $('.lightbox-caption'),
    lightboxClose: $('.lightbox-close'),
    playerPlayBtn: $('#player-play'),
    playerPrevBtn: $('#player-prev'),
    playerNextBtn: $('#player-next'),
    playerProgress: $('.player-progress'),
    playerProgressFill: $('.player-progress-fill'),
    playerCurrentTime: $('.player-time-current'),
    playerTotalTime: $('.player-time-total'),
    equalizer: $('.equalizer'),
    hugBtn: $('.hug-button'),
    hugMessage: $('.hug-message'),
    heroScroll: $('.hero-scroll'),
    heroClock: $('#hero-clock'),
    heroDate: $('#hero-date')
  };

  // ===================== UTILITY FUNCTIONS =====================
  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  function randomInt(min, max) {
    return Math.floor(randomBetween(min, max + 1));
  }

  // ===================== 1. LOADING SCREEN =====================
  function initLoading() {
    const starsContainer = document.querySelector('.loading-stars');
    // Create stars
    for (let i = 0; i < 50; i++) {
      const star = document.createElement('div');
      star.className = 'loading-star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.setProperty('--dur', `${randomBetween(1.5, 4)}s`);
      star.style.animationDelay = `${randomBetween(0, 3)}s`;
      starsContainer.appendChild(star);
    }

    // Hide loading after everything loaded
    window.addEventListener('load', () => {
      setTimeout(() => {
        dom.loading.classList.add('hidden');
        dom.body.style.overflow = 'auto';
      }, 2500);
    });

    // Fallback: hide after 5s
    setTimeout(() => {
      if (!dom.loading.classList.contains('hidden')) {
        dom.loading.classList.add('hidden');
        dom.body.style.overflow = 'auto';
      }
    }, 5000);

    dom.body.style.overflow = 'hidden';
  }

  // ===================== 2. PARTICLE SYSTEM (Stars, Aurora) =====================
  function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;
    const particles = [];
    const PARTICLE_COUNT = 150;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    class StarParticle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = randomBetween(0.5, 2.5);
        this.speed = randomBetween(0.02, 0.08);
        this.opacity = randomBetween(0.2, 0.8);
        this.direction = Math.random() > 0.5 ? 1 : -1;
        this.twinkleSpeed = randomBetween(0.005, 0.02);
        this.twinkleOffset = Math.random() * Math.PI * 2;
      }
      update() {
        this.y -= this.speed;
        if (this.y < -10) {
          this.y = h + 10;
          this.x = Math.random() * w;
        }
        this.opacity = 0.5 + 0.5 * Math.sin(Date.now() * this.twinkleSpeed + this.twinkleOffset);
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();

        // Glow for bigger stars
        if (this.size > 1.5) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.1})`;
          ctx.fill();
        }
      }
    }

    function init() {
      resize();
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new StarParticle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    init();
    animate();
  }

  // ===================== 3. LIVE CLOCK =====================
  function initClock() {
    function update() {
      const now = new Date();
      const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      };
      const dateStr = now.toLocaleDateString('id-ID', options);
      const timeStr = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      if (dom.heroDate) dom.heroDate.textContent = dateStr;
      if (dom.heroClock) dom.heroClock.textContent = timeStr;
    }

    update();
    setInterval(update, 1000);
  }

  // ===================== 4. LOVE COUNTER =====================
const startDate = new Date(2026, 1, 2, 0, 0, 0); // 2 Februari 2026

function initCounter() {

    function update() {

        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById("counter-days").textContent = days;
        document.getElementById("counter-hours").textContent = hours;
        document.getElementById("counter-minutes").textContent = minutes;
        document.getElementById("counter-seconds").textContent = seconds;
    }

    update();
    setInterval(update, 1000);
}

initCounter();
  // ===================== 5. LOVE LETTER - TYPEWRITER =====================
  function initTypewriter() {
    if (!dom.letterText) return;

    const text = CONFIG.letterText;
    let index = 0;
    dom.letterText.innerHTML = '';

    function type() {
      if (index < text.length) {
        const char = text.charAt(index);
        if (char === '\n') {
          dom.letterText.innerHTML += '<br>';
        } else {
          dom.letterText.innerHTML += char;
        }
        index++;
        const speed = char === '.' || char === ',' || char === '\n' ? 80 : randomBetween(30, 60);
        setTimeout(type, speed);
      } else {
        dom.letterText.innerHTML += '<span class="typing-cursor"></span>';
        state.letterTyped = true;
      }
    }

    // Start typewriter when letter section is visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !state.letterTyped) {
          setTimeout(type, 500);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(dom.letterText);
  }

  // ===================== 6. GALLERY =====================
  function initGallery() {
    if (!dom.galleryGrid) return;

    CONFIG.galleryImages.forEach((img, i) => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.style.animationDelay = `${i * 0.15}s`;

      item.innerHTML = `
        <img src="${img.src}" alt="Memory ${i + 1}" loading="lazy">
        <div class="polaroid-effect"></div>
        <div class="gallery-item-caption">${img.caption}</div>
      `;

      item.addEventListener('click', () => openLightbox(img.src, img.caption));
      dom.galleryGrid.appendChild(item);
    });
  }

  // ===================== 7. LIGHTBOX =====================
  function openLightbox(src, caption) {
    if (!dom.lightbox) return;
    dom.lightboxImg.src = src;
    dom.lightboxImg.alt = caption;
    dom.lightboxCaption.textContent = caption;
    dom.lightbox.classList.add('active');
    dom.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!dom.lightbox) return;
    dom.lightbox.classList.remove('active');
    dom.body.style.overflow = '';
  }

  // ===================== 8. MUSIC PLAYER =====================
  function initMusicPlayer() {

    const audio = document.getElementById("audioPlayer");

    if (!audio || !dom.playerPlayBtn) return;

    // Volume awal
    audio.volume = 0.5;

    // Tampilkan durasi lagu setelah metadata terbaca
    audio.addEventListener("loadedmetadata", () => {

        state.duration = audio.duration;

        if (dom.playerTotalTime) {
            dom.playerTotalTime.textContent = formatTime(audio.duration);
        }

    });

    // Update progress saat lagu diputar
    audio.addEventListener("timeupdate", () => {

        state.currentTime = audio.currentTime;

        updatePlayerUI();

    });

    // Lagu selesai
    audio.addEventListener("ended", () => {

        state.isPlaying = false;

        dom.playerPlayBtn.innerHTML = "▶";

        if (dom.equalizer) {
            dom.equalizer.classList.remove("active");
        }

        state.currentTime = 0;

        updatePlayerUI();

    });

    // Tombol Play / Pause
    dom.playerPlayBtn.addEventListener("click", () => {

        if (audio.paused) {

            audio.play().then(() => {

                state.isPlaying = true;

                dom.playerPlayBtn.innerHTML = "⏸";

                if (dom.equalizer) {
                    dom.equalizer.classList.add("active");
                }

            }).catch(console.error);

        } else {

            audio.pause();

            state.isPlaying = false;

            dom.playerPlayBtn.innerHTML = "▶";

            if (dom.equalizer) {
                dom.equalizer.classList.remove("active");
            }

        }

    });

    // Klik progress bar
    if (dom.playerProgress) {

        dom.playerProgress.addEventListener("click", (e) => {

            const rect = dom.playerProgress.getBoundingClientRect();

            const percent = (e.clientX - rect.left) / rect.width;

            audio.currentTime = percent * audio.duration;

        });

    }

    // ==============================
    // AUTOPLAY SETELAH KLIK "Buka Pesan ❤️"
    // ==============================

// ==============================
// AUTOPLAY SAAT KLIK PERTAMA DI HALAMAN
// ==============================

function startMusic() {

    audio.play().then(() => {

        state.isPlaying = true;

        dom.playerPlayBtn.innerHTML = "⏸";

        if (dom.equalizer) {
            dom.equalizer.classList.add("active");
        }

    }).catch(err => {

        console.log("Autoplay gagal:", err);

    });

}

// Jalankan sekali saat user pertama kali klik halaman
document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });

}
  function togglePlay() {
    state.isPlaying = !state.isPlaying;
    if (state.isPlaying) {
      dom.playerPlayBtn.innerHTML = '⏸';
      dom.equalizer.classList.add('active');
      // Generate subtle audio context feedback if possible
      try {
        if (!state.audioContext) {
          state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
          state.audioGain = state.audioContext.createGain();
          state.audioGain.gain.value = 0.05;
          state.audioGain.connect(state.audioContext.destination);
        }
      } catch (e) {
        // Audio not supported, just simulate
      }
    } else {
      dom.playerPlayBtn.innerHTML = '▶';
      dom.equalizer.classList.remove('active');
    }
  }

  function updatePlayerUI() {
    const percent = (state.currentTime / state.duration) * 100;
    if (dom.playerProgressFill) {
      dom.playerProgressFill.style.width = `${percent}%`;
    }
    if (dom.playerCurrentTime) {
      dom.playerCurrentTime.textContent = formatTime(state.currentTime);
    }
  }

  // ===================== 9. EQUALIZER =====================
  function initEqualizer() {
    const bars = document.querySelectorAll('.equalizer-bar');
    bars.forEach((bar, i) => {
      const height = randomBetween(10, 35);
      bar.style.setProperty('--h', `${height}px`);
      bar.style.setProperty('--dur', `${randomBetween(0.4, 1.2)}s`);
      bar.style.animationDelay = `${i * 0.1}s`;
    });
  }

  // ===================== 10. FLOATING ELEMENTS =====================
  function createFloatingElement(type) {
    const el = document.createElement('div');
    el.className = 'floating-element';

    const emojis = {
      firefly: ['✨', '🪲', '💫'],
      heart: ['❤️', '💕', '💗', '💖'],
      sparkle: ['✦', '✧', '⭐', '🌟']
    };

    const char = emojis[type] ? emojis[type][randomInt(0, emojis[type].length - 1)] : '✨';
    el.textContent = char;
    el.style.left = `${randomBetween(5, 95)}%`;
    el.style.bottom = '-30px';
    el.style.fontSize = `${randomBetween(14, 28)}px`;
    el.style.setProperty('--dur', `${randomBetween(5, 10)}s`);
    el.style.setProperty('--max-opacity', randomBetween(0.4, 0.9));
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 10000);
  }

  function initFloatingElements() {
    const { fireflyInterval, heartInterval, sparkleInterval } = CONFIG.floatingElements;

    setInterval(() => createFloatingElement('firefly'), fireflyInterval);
    setInterval(() => createFloatingElement('heart'), heartInterval);
    setInterval(() => createFloatingElement('sparkle'), sparkleInterval);

    // Create initial batch
    for (let i = 0; i < 5; i++) {
      setTimeout(() => createFloatingElement('firefly'), i * 500);
      setTimeout(() => createFloatingElement('heart'), i * 700);
      setTimeout(() => createFloatingElement('sparkle'), i * 300);
    }
  }

  // ===================== 11. SHOOTING STARS =====================
  function createShootingStar() {
    const el = document.createElement('div');
    el.className = 'shooting-star-el';
    el.style.top = `${randomBetween(5, 40)}%`;
    el.style.left = `${randomBetween(0, 30)}%`;
    el.style.setProperty('--dur', `${randomBetween(1.5, 3.5)}s`);
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 4000);
  }

  function initShootingStars() {
    createShootingStar();
    setInterval(createShootingStar, CONFIG.floatingElements.shootingStarInterval);
  }

  // ===================== 12. VIRTUAL HUG =====================
  function initVirtualHug() {
    if (!dom.hugBtn) return;

    dom.hugBtn.addEventListener('click', () => {
      if (state.isHugActive) return;
      state.isHugActive = true;

      // Show message
      dom.hugMessage.classList.add('show');
      dom.hugMessage.textContent = '🤗 Kamu dapat pelukan hangat dari Sayanggkuu ❤️';

      // Galaxy explosion particles
      createGalaxyExplosion();

      // Reset after delay
      setTimeout(() => {
        state.isHugActive = false;
      }, 3000);

      // Hide message after 5s
      setTimeout(() => {
        dom.hugMessage.classList.remove('show');
      }, 5000);
    });
  }

  function createGalaxyExplosion() {
    const container = document.createElement('div');
    container.className = 'hug-particles-container';
    document.body.appendChild(container);

    const colors = ['#ff2d95', '#8b5cf6', '#00d4ff', '#ff69b4', '#fff', '#ffd700'];
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    for (let i = 0; i < 80; i++) {
      const particle = document.createElement('div');
      particle.className = 'hug-particle';
      const size = randomBetween(4, 14);
      const angle = Math.random() * Math.PI * 2;
      const distance = randomBetween(100, 400);
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      const color = colors[randomInt(0, colors.length - 1)];

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${cx}px`;
      particle.style.top = `${cy}px`;
      particle.style.background = color;
      particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
      particle.style.setProperty('--x', `${x}px`);
      particle.style.setProperty('--y', `${y}px`);
      particle.style.setProperty('--dur', `${randomBetween(1.5, 3.5)}s`);

      // Heart shape for some particles
      if (i % 3 === 0) {
        particle.textContent = '❤️';
        particle.style.background = 'transparent';
        particle.style.boxShadow = 'none';
        particle.style.fontSize = `${size * 2}px`;
      }

      container.appendChild(particle);
    }

    setTimeout(() => container.remove(), 4000);
  }

  // ===================== 13. NAVIGATION =====================
  function initNavigation() {
    if (!dom.navToggle || !dom.navLinks) return;

    dom.navToggle.addEventListener('click', () => {
      dom.navLinks.classList.toggle('active');
    });

    // Close nav on link click
    dom.navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        dom.navLinks.classList.remove('active');
      });
    });

    // Close on scroll
    window.addEventListener('scroll', () => {
      dom.navLinks.classList.remove('active');
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ===================== 14. SCROLL ANIMATIONS =====================
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    // Animate glass cards and sections
    document.querySelectorAll('.glass-card, .gallery-item, .counter-box, .section-title').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(el);
    });

    // Hero scroll button
    if (dom.heroScroll) {
      dom.heroScroll.addEventListener('click', () => {
        const loveCounter = document.getElementById('love-counter');
        if (loveCounter) {
          loveCounter.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  // ===================== 15. LIGHTBOX EVENTS =====================
  function initLightboxEvents() {
    if (!dom.lightbox) return;
    dom.lightboxClose.addEventListener('click', closeLightbox);
    dom.lightbox.addEventListener('click', (e) => {
      if (e.target === dom.lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // ===================== 16. UPDATE HERO DATE =====================
  function updateHeroDateDisplay() {
    if (dom.heroDate) {
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      dom.heroDate.textContent = new Date().toLocaleDateString('id-ID', options);
    }
  }

  // ===================== INITIALIZE ALL =====================
  function init() {
    console.log('🚀 Midnight Love Romance initialized');
    console.log('❤️ Happy Girlfriend Day Sayanggkuu!');

    initLoading();
    initParticles();
    initClock();
    initCounter();
    initTypewriter();
    initGallery();
    initLightboxEvents();
    initMusicPlayer();
    initEqualizer();
    initFloatingElements();
    initShootingStars();
    initVirtualHug();
    initNavigation();
    initScrollAnimations();
    updateHeroDateDisplay();
  }

  init();
});

const audio = document.getElementById("audioPlayer");

function startMusicOnce() {
    if (!audio) return;

    audio.play().catch(err => console.log(err));

    document.removeEventListener("click", startMusicOnce);
    document.removeEventListener("touchstart", startMusicOnce);
}

document.addEventListener("click", startMusicOnce);
document.addEventListener("touchstart", startMusicOnce);