/* ==========================================================================
   RIDHIL PORTFOLIO - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initAccentSwitcher();
  initTime();
  initFilters();
  initPromptInspector();
  initContactModal();
  initMobileMenu();
  initVideoControls();
  initCertificateModal();
  // Clear any legacy client-side photo cache so the official asset always loads
  try { localStorage.removeItem('ridhil_custom_user_photo'); } catch (e) {}
});

// Professional Accent & Color Pattern Switcher
function initAccentSwitcher() {
  const accentBtns = document.querySelectorAll('.accent-dot-btn');
  if (!accentBtns.length) return;

  function applyAccent(accentKey) {
    document.documentElement.setAttribute('data-accent', accentKey);
    accentBtns.forEach(btn => {
      if (btn.getAttribute('data-accent') === accentKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  const savedAccent = localStorage.getItem('ridhil_accent') || 'cobalt';
  applyAccent(savedAccent);

  const labels = {
    cobalt: 'Cobalt Blue 🔵',
    emerald: 'Emerald Teal 🟢',
    violet: 'Creative Violet 🟣',
    monochrome: 'Slate Minimal ⚪'
  };

  accentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-accent');
      applyAccent(key);
      localStorage.setItem('ridhil_accent', key);
      showToast(`Accent: ${labels[key] || key}`);
    });
  });
}

// 1. THEME SWITCHER (Executive Light <-> Midnight Slate)
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('ridhil_theme') || 'dark';

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

      applyTheme(nextTheme);
      localStorage.setItem('ridhil_theme', nextTheme);
      showToast(nextTheme === 'dark' ? 'Switched to Midnight Slate Mode 🌙' : 'Switched to Executive Light Mode ☀️');
    });
  }
}

function applyTheme(themeId) {
  document.documentElement.setAttribute('data-theme', themeId);
  
  const themeIcon = document.getElementById('theme-icon');
  const themeText = document.getElementById('theme-text');

  if (themeId === 'light') {
    document.documentElement.classList.remove('dark');
    if (themeIcon) {
      themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />';
    }
    if (themeText) {
      themeText.textContent = 'Light';
    }
  } else {
    document.documentElement.classList.add('dark');
    if (themeIcon) {
      themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />';
    }
    if (themeText) {
      themeText.textContent = 'Dark';
    }
  }
}

// 2. LIVE TIME INDICATOR (India Standard Time)
function initTime() {
  const timeEl = document.getElementById('live-time');
  if (!timeEl) return;

  function update() {
    const now = new Date();
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    };
    timeEl.textContent = new Intl.DateTimeFormat('en-US', options).format(now) + ' IST';
  }
  update();
  setInterval(update, 60000);
}

// 3. PROJECT FILTERING
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
          }, 10);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// 4. PROMPT RECIPE INSPECTOR MODAL
const promptDatabase = {
  'zanotic': {
    title: 'Zanotic — Luxury Perfume Commercial',
    tools: 'Live Camera Direction + Studio Lighting + Premiere Pro / Flow Suite',
    prompt: 'Commercial product cinematography for Zanotic luxury perfume, dark moody aesthetic, rim highlights tracing bottle silhouette, macro tactile hand interaction, 1080x1920 vertical commercial format, studio color grading.',
    negative: 'Overexposed, shaky camera, low resolution, poor lighting, unnatural reflections',
    motion: 'Slow tactile reveal, dramatic rim lighting pan, focused macro depth of field',
    notes: 'Directed and edited as a high-conversion commercial video showcase for luxury fragrance branding, combining dynamic product reveal with atmospheric sound design.'
  },
  'zanotic2': {
    title: 'Zanotti — ABBA Perfume Luxury Commercial',
    tools: 'Live Camera Direction + Studio Lighting + Premiere Pro / Flow Suite',
    prompt: 'Cinematic commercial direction for Zanotti ABBA perfume, vibrant red exotic sports car backdrop, crystalline blue bottle tactile reveal in natural golden sunlight, shallow depth of field, 1080x1920 vertical commercial format, color-matched grading.',
    negative: 'Overexposed, shaky camera, low resolution, unnatural reflections, jitter',
    motion: 'Dynamic hand reveal, luxury automotive reflections, seamless macro camera pan',
    notes: 'Directed and edited as an elite luxury lifestyle commercial, pairing automotive prestige aesthetics with signature fragrance bottle design.'
  },
  'evostyle': {
    title: 'Evostyle — Luxury Fashion Boutique Commercial',
    tools: 'AI Video Generation + Cinematic Fashion Direction + Flow Creative Suite',
    prompt: 'Cinematic boutique fashion commercial for Evostyle ("We style, You smile."), twilight luxury SUV arrival outside illuminated glass storefront, model browsing vibrant embroidered ethnic collections, tactile fabric macro close-ups, confident editorial aisle walk in ivory gold-embroidered salwar suit, 1080x1920 vertical commercial format, warm boutique color grade.',
    negative: 'Overexposed, shaky camera, low resolution, unnatural reflections, distorted fabric, jitter',
    motion: 'Dynamic exterior arrival whip pan, macro textile detail cuts, smooth front-facing editorial runway tracking shot',
    notes: 'Directed and edited as a full-storyline luxury boutique commercial combining automotive arrival prestige, tactile craftsmanship details, and an editorial runway reveal.'
  },
  'gonext': {
    title: 'GONEXT Logistics — Cold-Chain & Delivery Commercial',
    tools: 'AI Video Generation + Commercial Brand Direction + Flow Creative Suite',
    prompt: 'High-energy commercial video for GONEXT Logistics, dark blue branded delivery fleet driving past golden-hour futuristic glass skyline, cold-chain fresh produce packaging and barcode warehouse scan, real-time GPS route interface, smiling uniformed courier doorstep handoff, aerial dusk city highway finale, 1080x1920 vertical commercial format.',
    negative: 'Overexposed, shaky camera, low resolution, blurry branding, distorted faces, jitter',
    motion: 'Fast-paced kinetic match cuts, low-angle highway tracking shot, aerial drone city flyover, crisp end-card reveal',
    notes: 'Produced by Aiora Media as an end-to-end AI commercial campaign for GONEXT Logistics, blending futuristic cityscapes with authentic cold-chain & last-mile delivery storytelling.'
  },
  'travelx': {
    title: 'TravelX Tours — Santa Christmas Commercial',
    tools: 'AI Video Generation + Lip-Sync Voiceover + Flow Creative Suite',
    prompt: 'Festive cinematic AI commercial for TravelX Tours starring Santa Claus landing a glowing reindeer sleigh in front of illuminated India Gate at night, opening a branded TravelX gift box revealing Bali, Vietnam cruise, snowy Alpine cable car, and Eiffel Tower family travel montages, closing with miniature winter diorama suitcase, 1080x1920 vertical format.',
    negative: 'Overexposed, shaky camera, low resolution, distorted faces, blurry branding, jitter',
    motion: 'Dynamic sleigh flyover, comedic landing cut, smooth office walk-in, travel montage transitions, glowing suitcase end-card reveal',
    notes: 'Directed and edited as a festive seasonal brand campaign for TravelX Tours featuring realistic Santa character consistency, synchronized Malayalam narration, and rich holiday destination visuals.'
  },
  'cocowhite': {
    title: 'CoCoWhite — Facial Tissue Commercial',
    tools: 'AI Video Generation + Lifestyle Brand Direction + Flow Creative Suite',
    prompt: 'Seamless lifestyle commercial for CoCoWhite facial tissues ("A Little Essential. Everywhere."), rhythmic tissue-pull match cuts across child painting, fine dining, golden-hour bedroom, office coffee spill, luxury car console, fitness studio, kitchen prep, and baby care, finishing with macro water-droplet splash on purple-blue gradient box, 1080x1920 vertical format.',
    negative: 'Overexposed, shaky camera, low resolution, distorted hands, blurry packaging, jitter',
    motion: 'Rhythmic tissue-pull match-cut transitions, macro droplet studio reveal, sleek reflective studio packshot',
    notes: 'Directed and edited as a high-retention everyday lifestyle commercial showcasing CoCoWhite packaging consistency across diverse daily scenes and dynamic product close-ups.'
  },
  'tuscani': {
    title: 'Tuscani Tapware — Luxury Faucet Commercial',
    tools: 'AI Video Generation + Character Lip-Sync + Narrative Brand Direction',
    prompt: 'Comedic luxury commercial for Tuscani Tapware Singapore, Uncle Tan spying through a brass telescope as a Tuscani box arrives at his sister Mei\'s sunlit villa, sneaking inside to test a brushed-gold architectural waterfall basin tap in an emerald marble bathroom, crisp product hero end-card ("Where Function Meets Timeless Design"), 1080x1920 vertical format.',
    negative: 'Overexposed, shaky camera, low resolution, distorted faces, unnatural water flow, jitter',
    motion: 'Spy-comedy sneaky pans, close-up waterfall faucet flow reveal, playful dialogue reaction cuts, studio packshot transition',
    notes: 'Directed and edited as a story-driven brand film blending comedic character acting, synchronized English dialogue, and luxury architectural bathroom product cinematography.'
  },
  'azur': {
    title: 'Azur (Scentara Arabian) — Luxury Perfume Commercial',
    tools: 'AI Video Generation + Character Lip-Sync + Luxury Brand Direction',
    prompt: 'Luxury fragrance commercial for Azur by Scentara Arabian, stylish dark-haired man in a tailored black coat strolling along a golden-hour waterfront as admirers ask about his scent, applying the sculpted gold-capped Azur Extrait de Parfum bottle, passing a Scentara Arabian boutique, and placing the amber glass flacon on white marble before a warm evening embrace, golden brand end-card, 1080x1920 vertical format.',
    negative: 'Text distortion on bottle label, flat lighting, low resolution, jerky motion, washed-out colors',
    motion: 'Smooth waterfront tracking shots, intimate neck-spray close-up, boutique storefront pan, marble tabletop hero bottle reveal',
    notes: 'Directed as a high-fashion narrative fragrance film pairing conversational street storytelling, clean label consistency, and warm editorial lighting in 1080x1920.'
  },
  'cinema': {
    title: 'Chronos 2099 — Sci-Fi Generative Film',
    tools: 'Nano Banana OmniFlash + Seedance AI Video + Flow',
    prompt: '/imagine prompt: Anamorphic 35mm cinematic film still, atmospheric rainy futuristic Neo-Tokyo street, holographic neon billboards casting magenta and cyan specular reflections on wet asphalt, solitary wanderer in techwear with glowing visor holding translucent umbrella, towering brutalist megastructures with monorail cutting through smog, volumetric mist, photorealistic grain, directed by Ridley Scott --ar 16:9 --pipeline [Nano Banana OmniFlash + Seedance]',
    negative: '--no lowres, blurred background, CGI render, cartoon, oversaturated, deformed hands',
    motion: 'Camera Track Forward 1.8, Slow Crane Rise, Ambient Rain Particles + Fog Drift via Seedance',
    notes: 'Engineered keyframes using Nano Banana OmniFlash for exact character and world consistency, then brought to life using Seedance AI Video camera motion and Flow suite post-production.'
  },
  'fashion': {
    title: 'Avant-Garde Void — Luxury Haute Couture Editorial',
    tools: 'Nano Banana OmniFlash + Flow Creative Suite + Topaz AI',
    prompt: 'High fashion editorial photography for Vogue, haute couture model draped in liquid iridescent sculptural silk dress, architectural brutalist concrete pavilion, natural overcast sky lighting from above, high cheekbones, wet-look slicked back hair, sharp textile folds, studio grade color grading --ar 16:9 --pipeline [Nano Banana OmniFlash]',
    negative: 'bad anatomy, distorted fabric, plastic skin, oversmoothed, low quality',
    motion: 'Static high-fashion plate with subtle fabric shimmer and micro optical breath',
    notes: 'Rendered at native 4K using Nano Banana OmniFlash with custom textile and skin-texture controls, composited in Flow Creative Suite for print fidelity.'
  },
  'auto': {
    title: 'Solitude Noir — Conceptual Hypercar Reveal',
    tools: 'Kling AI Video + Flow + Nano Banana OmniFlash',
    prompt: 'Ultra-luxury aerodynamic hypercar prototype in a dark minimalist architectural concrete studio, dramatic rim light carving carbon fiber contours, gloss reflection floor, aggressive LED matrix headlamps illuminating subtle haze, 8k commercial cinematography, medium shot, Hasselblad H6D-100c --ar 16:9 --pipeline [Kling + Flow]',
    negative: 'blurry, scratches, cartoon, watermark, distorted wheels, low poly',
    motion: 'Orbital 360 camera arc with motion blur and headlight lens bloom flare via Kling AI',
    notes: 'Created for an automotive design pitch. Kling AI was used for smooth 60fps slow-motion camera pan with Flow Creative Suite grading.'
  }
};

function initPromptInspector() {
  const modal = document.getElementById('prompt-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const inspectBtns = document.querySelectorAll('.inspect-prompt-btn');
  const copyBtn = document.getElementById('copy-prompt-btn');

  inspectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-key');
      const data = promptDatabase[key];
      if (!data) return;

      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-tools').textContent = data.tools;
      document.getElementById('modal-prompt').textContent = data.prompt;
      document.getElementById('modal-negative').textContent = data.negative;
      document.getElementById('modal-motion').textContent = data.motion;
      document.getElementById('modal-notes').textContent = data.notes;

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
      document.body.style.overflow = 'auto';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const text = document.getElementById('modal-prompt').textContent;
      navigator.clipboard.writeText(text).then(() => {
        showToast('Prompt copied to clipboard! ✦');
      });
    });
  }
}

// 5. CONTACT MODAL (CALL, WHATSAPP, EMAIL)
function initContactModal() {
  const contactModal = document.getElementById('contact-action-modal');
  const closeContactBtn = document.getElementById('close-contact-modal-btn');
  const openContactBtns = document.querySelectorAll('.open-contact-modal-btn');
  const copyEmailBtns = document.querySelectorAll('.copy-email-btn');

  function openModal() {
    if (!contactModal) return;
    contactModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!contactModal) return;
    contactModal.classList.remove('open');
    document.body.style.overflow = 'auto';
  }

  openContactBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeContactBtn) {
    closeContactBtn.addEventListener('click', closeModal);
  }

  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        closeModal();
      }
    });
  }


  // Handle escape key to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (contactModal?.classList.contains('open')) closeModal();
      const promptModal = document.getElementById('prompt-modal');
      if (promptModal?.classList.contains('open')) {
        promptModal.classList.remove('open');
        document.body.style.overflow = 'auto';
      }
      const certModal = document.getElementById('certificate-modal');
      if (certModal?.classList.contains('open')) {
        certModal.classList.remove('open');
        document.body.style.overflow = 'auto';
      }
    }
  });

  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = 'richuridhil@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email copied: richuridhil@gmail.com');
      });
    });
  });
}

// 6. 4K CERTIFICATE INSPECTION & ZOOM MODAL
function initCertificateModal() {
  const modal = document.getElementById('certificate-modal');
  const closeBtn = document.getElementById('close-cert-modal-btn');
  const openBtns = document.querySelectorAll('.inspect-cert-btn, .cert-preview-clickable');
  const img = document.getElementById('cert-full-image');
  const viewport = document.getElementById('cert-viewport');
  const zoomInBtn = document.getElementById('cert-zoom-in-btn');
  const zoomOutBtn = document.getElementById('cert-zoom-out-btn');
  const zoomResetBtn = document.getElementById('cert-zoom-reset-btn');
  const zoomLevelText = document.getElementById('cert-zoom-level');

  if (!modal || !img) return;

  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;

  function updateTransform() {
    img.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
    if (zoomLevelText) {
      zoomLevelText.textContent = `${Math.round(scale * 100)}%`;
    }
    if (viewport) {
      viewport.style.cursor = scale > 1 ? 'grab' : 'default';
      if (scale <= 1) viewport.classList.remove('grabbing');
    }
  }

  function resetZoom() {
    scale = 1;
    translateX = 0;
    translateY = 0;
    updateTransform();
  }

  function openModal() {
    resetZoom();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto';
    resetZoom();
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      scale = Math.min(scale + 0.35, 3.5);
      updateTransform();
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      scale = Math.max(scale - 0.35, 0.7);
      if (scale <= 1) {
        translateX = 0;
        translateY = 0;
      }
      updateTransform();
    });
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', resetZoom);
  }

  if (viewport) {
    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      const nextScale = Math.min(Math.max(scale + delta, 0.7), 3.5);
      if (nextScale !== scale) {
        scale = nextScale;
        if (scale <= 1) {
          translateX = 0;
          translateY = 0;
        }
        updateTransform();
      }
    }, { passive: false });

    viewport.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || scale <= 1) return;
      isDragging = true;
      startX = e.clientX - translateX;
      startY = e.clientY - translateY;
      viewport.style.cursor = 'grabbing';
      viewport.classList.add('grabbing');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      translateX = e.clientX - startX;
      translateY = e.clientY - startY;
      updateTransform();
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        viewport.style.cursor = scale > 1 ? 'grab' : 'default';
        viewport.classList.remove('grabbing');
      }
    });

    viewport.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1 && scale > 1) {
        isDragging = true;
        startX = e.touches[0].clientX - translateX;
        startY = e.touches[0].clientY - translateY;
      }
    }, { passive: true });

    viewport.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      translateX = e.touches[0].clientX - startX;
      translateY = e.touches[0].clientY - startY;
      updateTransform();
    }, { passive: true });

    viewport.addEventListener('touchend', () => {
      isDragging = false;
    });
  }
}

// 7. MOBILE MENU TOGGLE
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
      });
    });
  }
}

// TOAST NOTIFICATION HELPER
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span>✦</span><span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// 6. VIDEO PLAYER CONTROLS (FULLSCREEN, SMOOTH SCROLL-SYNC & RELIABLE TAP)
function initVideoControls() {
  const registeredVideos = [];
  const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let soundEnabled = true;      // Auto-sound once user unlocks audio via genuine tap/click
  let userInteracted = false;   // Browser audio unlock tracker (click/keydown ONLY, never scroll)
  let activeController = null;  // Currently active sounding video

  // Safe play helper: retries muted if browser blocks unmuted autoplay
  function safePlay(controller, wantSound) {
    const { video } = controller;
    video.muted = !wantSound;
    controller.updateMuteState();

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        if (err && err.name === 'AbortError') return;
        // If unmuted playback is blocked by browser autoplay policy, fall back to muted playback so video never freezes
        if (!video.muted) {
          video.muted = true;
          controller.updateMuteState();
          video.play().catch(() => {});
        }
      });
    }
  }

  // Unlock audio ONLY on genuine click/keydown gestures (never scroll/pointerdown to avoid tap race or freeze)
  function unlockAudioFromGesture(e) {
    if (userInteracted) return;
    // Let direct video/mute clicks handle their own playback transition cleanly without double-toggling
    if (e.target && e.target.closest && e.target.closest('.project-image-wrap')) return;
    userInteracted = true;
    updateActiveVideoOnScroll();
  }

  document.addEventListener('click', unlockAudioFromGesture, { passive: true });
  document.addEventListener('keydown', unlockAudioFromGesture, { passive: true });

  // Helper to mute all other videos without freezing visible ones
  function muteOtherVideos(currentVideo) {
    registeredVideos.forEach(item => {
      if (item.video !== currentVideo && !item.video.muted) {
        item.video.muted = true;
        item.updateMuteState();
      }
    });
  }

  function setupVideo(videoId, muteBtnId, muteIconId, fsBtnId, label) {
    const video = document.getElementById(videoId);
    const muteBtn = document.getElementById(muteBtnId);
    const muteIcon = document.getElementById(muteIconId);
    const fsBtn = document.getElementById(fsBtnId);
    if (!video) return;

    const wrap = video.closest('.project-image-wrap');
    let statusBadge = null;
    let badgeTimer = null;

    if (wrap) {
      statusBadge = document.createElement('div');
      statusBadge.className = 'video-status-badge';
      statusBadge.setAttribute('aria-hidden', 'true');
      wrap.appendChild(statusBadge);
    }

    function showCenterBadge(type, persistent = false) {
      if (!statusBadge) return;
      clearTimeout(badgeTimer);

      const icons = {
        play: '<svg class="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
        pause: '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
        soundOn: '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>',
        soundOff: '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/><path stroke-linecap="round" stroke-linejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/></svg>',
        loading: '<svg class="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle><path class="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"></path></svg>'
      };

      statusBadge.innerHTML = icons[type] || icons.play;
      statusBadge.classList.remove('visible', 'persistent');
      statusBadge.classList.add(persistent ? 'persistent' : 'visible');

      if (!persistent) {
        badgeTimer = setTimeout(() => {
          statusBadge.classList.remove('visible');
        }, 700);
      }
    }

    function hideCenterBadge() {
      if (!statusBadge) return;
      clearTimeout(badgeTimer);
      statusBadge.classList.remove('visible', 'persistent');
    }

    function updateMuteState() {
      if (!muteIcon) return;
      if (video.muted) {
        muteIcon.innerHTML = `
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"></path>
        `;
        muteBtn?.setAttribute('title', 'Unmute Sound');
      } else {
        muteIcon.innerHTML = `
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
        `;
        muteBtn?.setAttribute('title', 'Mute Sound');
      }
    }

    const controller = {
      video,
      muteBtn,
      muteIcon,
      label,
      isVisible: false,
      userPaused: false,
      updateMuteState
    };
    registeredVideos.push(controller);
    updateMuteState();

    // Show spinner only while actively buffering and trying to play
    video.addEventListener('waiting', () => {
      if (!video.paused) {
        showCenterBadge('loading', true);
      }
    });

    video.addEventListener('playing', () => {
      if (statusBadge?.classList.contains('persistent') && !controller.userPaused) {
        hideCenterBadge();
      }
    });

    // Hover on desktop mouse switches active audio cleanly without freezing other cards
    const card = video.closest('.project-card');
    if (card && isFinePointer) {
      card.addEventListener('mouseenter', () => {
        if (soundEnabled && userInteracted && !controller.userPaused && activeController !== controller) {
          activeController = controller;
          muteOtherVideos(video);
          safePlay(controller, true);
        }
      });
    }

    // Manual mute button toggle
    if (muteBtn) {
      muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userInteracted = true;
        controller.userPaused = false;
        if (video.muted) {
          soundEnabled = true;
          activeController = controller;
          muteOtherVideos(video);
          safePlay(controller, true);
          showCenterBadge('soundOn');
          showToast(`${label} sound ON 🔊`);
        } else {
          soundEnabled = false;
          video.muted = true;
          updateMuteState();
          showCenterBadge('soundOff');
          showToast(`${label} sound muted`);
        }
      });
    }

    // When a video plays unmuted, mute all other videos
    video.addEventListener('play', () => {
      if (!video.muted) {
        muteOtherVideos(video);
      }
    });

    video.addEventListener('volumechange', updateMuteState);

    function enterFullscreen() {
      userInteracted = true;
      activeController = controller;
      muteOtherVideos(video);

      // Force 9:16 contain ratio and enable native player controls inside fullscreen
      video.style.setProperty('object-fit', 'contain', 'important');
      video.classList.remove('object-cover');
      video.classList.add('object-contain', 'fs-9-16');
      video.controls = true;

      if (video.paused) {
        safePlay(controller, soundEnabled);
      } else if (soundEnabled && video.muted) {
        video.muted = false;
        updateMuteState();
      }

      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen(); // iOS Safari native full screen
      } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
      }
    }

    if (fsBtn) {
      fsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        enterFullscreen();
      });
    }

    // Double click on desktop enters fullscreen
    video.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      enterFullscreen();
    });

    // Reliable single tap/click handler on video (or persistent play badge)
    function handleVideoTap(e) {
      if (e) e.stopPropagation();
      userInteracted = true;

      // If video is currently paused -> resume & unmute (if sound enabled)
      if (video.paused) {
        controller.userPaused = false;
        activeController = controller;
        muteOtherVideos(video);
        safePlay(controller, soundEnabled);
        showCenterBadge(soundEnabled ? 'soundOn' : 'play');
        return;
      }

      // If video is already playing silently (muted) -> first tap turns sound ON instead of pausing!
      if (video.muted) {
        controller.userPaused = false;
        soundEnabled = true;
        activeController = controller;
        muteOtherVideos(video);
        video.muted = false;
        updateMuteState();
        showCenterBadge('soundOn');
        showToast(`${label} sound ON 🔊`);
        return;
      }

      // Otherwise video is playing with sound -> pause it cleanly
      controller.userPaused = true;
      video.pause();
      showCenterBadge('play', true);
    }

    video.addEventListener('click', handleVideoTap);
    if (statusBadge) {
      statusBadge.addEventListener('click', handleVideoTap);
    }
  }

  // Register all portfolio videos
  setupVideo('zanotic-video', 'zanotic-mute-btn', 'zanotic-mute-icon', 'zanotic-fs-btn', 'Commercial 1');
  setupVideo('zanotic-video-2', 'zanotic-mute-btn-2', 'zanotic-mute-icon-2', 'zanotic-fs-btn-2', 'Commercial 2');
  setupVideo('evostyle-video', 'evostyle-mute-btn', 'evostyle-mute-icon', 'evostyle-fs-btn', 'Evostyle');
  setupVideo('gonext-video', 'gonext-mute-btn', 'gonext-mute-icon', 'gonext-fs-btn', 'GONEXT Logistics');
  setupVideo('travelx-video', 'travelx-mute-btn', 'travelx-mute-icon', 'travelx-fs-btn', 'TravelX Tours');
  setupVideo('cocowhite-video', 'cocowhite-mute-btn', 'cocowhite-mute-icon', 'cocowhite-fs-btn', 'CoCoWhite');
  setupVideo('tuscani-video', 'tuscani-mute-btn', 'tuscani-mute-icon', 'tuscani-fs-btn', 'Tuscani Tapware');
  setupVideo('azur-video', 'azur-mute-btn', 'azur-mute-icon', 'azur-fs-btn', 'Azur Perfume');

  // Preserve strict 9:16 aspect ratio and toggle native controls in fullscreen
  function syncFullscreenAspectRatio() {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    registeredVideos.forEach(item => {
      if (fsEl === item.video) {
        item.video.style.setProperty('object-fit', 'contain', 'important');
        item.video.classList.remove('object-cover');
        item.video.classList.add('object-contain', 'fs-9-16');
        item.video.controls = true;
      } else {
        item.video.style.removeProperty('object-fit');
        item.video.classList.remove('object-contain', 'fs-9-16');
        item.video.classList.add('object-cover');
        item.video.controls = false;
      }
    });
  }
  document.addEventListener('fullscreenchange', syncFullscreenAspectRatio);
  document.addEventListener('webkitfullscreenchange', syncFullscreenAspectRatio);

  // Use IntersectionObserver so only visible videos play (prevents 148MB bandwidth clog & frozen frames)
  if ('IntersectionObserver' in window) {
    const visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const controller = registeredVideos.find(item => item.video === entry.target);
        if (!controller) return;
        controller.isVisible = entry.isIntersecting;

        if (entry.isIntersecting) {
          if (!controller.userPaused && controller.video.paused) {
            const shouldSound = soundEnabled && userInteracted && activeController === controller;
            safePlay(controller, shouldSound);
          }
        } else {
          // Reset manual pause when scrolled completely out of view so it auto-plays cleanly when revisited
          controller.userPaused = false;
          controller.video.muted = true;
          if (!controller.video.paused) {
            controller.video.pause();
          }
          controller.updateMuteState();
        }
      });
      updateActiveVideoOnScroll();
    }, { rootMargin: '150px 0px', threshold: 0.15 });

    registeredVideos.forEach(item => visibilityObserver.observe(item.video));
  }

  // Automatic Viewport & Scroll Center Detection for Audio Focus
  function findFocusedVideo() {
    const viewportCenter = window.innerHeight / 2;
    let bestCandidate = null;
    let minDistance = Infinity;

    registeredVideos.forEach(item => {
      const rect = item.video.getBoundingClientRect();
      if (rect.bottom > 80 && rect.top < window.innerHeight - 80) {
        const itemCenter = rect.top + rect.height / 2;
        const dist = Math.abs(itemCenter - viewportCenter);
        if (dist < minDistance) {
          minDistance = dist;
          bestCandidate = item;
        }
      }
    });

    return bestCandidate;
  }

  // Update which visible video plays (keeping all visible cards smoothly playing muted, only focused gets sound)
  function updateActiveVideoOnScroll() {
    const candidate = findFocusedVideo();

    if (candidate) {
      activeController = candidate;

      registeredVideos.forEach(item => {
        const rect = item.video.getBoundingClientRect();
        const inViewport = rect.bottom > 0 && rect.top < window.innerHeight;

        if (item === candidate) {
          if (!item.userPaused) {
            const wantSound = soundEnabled && userInteracted;
            if (item.video.paused) {
              safePlay(item, wantSound);
            } else if (wantSound && item.video.muted) {
              muteOtherVideos(item.video);
              item.video.muted = false;
              item.updateMuteState();
            }
          }
        } else if (inViewport) {
          // Keep other visible cards in the same row smoothly playing MUTED (never frozen!)
          item.video.muted = true;
          if (!item.userPaused && item.video.paused) {
            safePlay(item, false);
          }
          item.updateMuteState();
        }
      });
    } else if (activeController) {
      registeredVideos.forEach(item => {
        item.video.muted = true;
        item.updateMuteState();
      });
      activeController = null;
    }
  }

  // Debounced scroll listener (prevents rapid play/pause thrashing during fast scroll)
  let scrollDebounceTimer = null;
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        clearTimeout(scrollDebounceTimer);
        scrollDebounceTimer = setTimeout(updateActiveVideoOnScroll, 80);
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  // Initial check on page load
  setTimeout(updateActiveVideoOnScroll, 250);
}

