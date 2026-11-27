/**
 * SurgSafe — Main Interactive Script
 * - Repeating Scroll Animations (Scroll Down & Scroll Up via AOS mirror: true)
 * - Sticky Glassmorphic Navbar & Scroll Spy
 * - Accessible Mobile Navigation Drawer
 * - Seamless PNG Logo Detection with SVG Shield Fallback
 * - Detailed Interactive SurgSafe Mobile App Simulator:
 *   * 3 WHO Phases (Sign In, Time Out, Sign Out)
 *   * 5 Surgical Team Roles (Operator, Asisten Bedah, Dokter & Penata Anestesi, Scrub Nurse, Sirkuler)
 *   * Speech-to-Text Voice Dictation Input
 *   * Real-Time Auto-Save Indicator
 *   * Offline-First Mode Toggle & Auto-Sync Queue
 * - Download App Modal & Email Clipboard Copy
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. AOS (Animate On Scroll) — Replays on BOTH Scroll Down & Scroll Up
     -------------------------------------------------------------------------- */
  function initScrollAnimations() {
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof window.AOS !== 'undefined') {
      window.AOS.init({
        once: false,       // replay animation whenever element re-enters viewport
        mirror: true,      // animate out when scrolling past & replay on scroll up
        duration: 680,
        easing: 'ease-out-cubic',
        offset: 56,
        anchorPlacement: 'top-bottom',
        disable: function () {
          return prefersReduced;
        }
      });

      // Refresh AOS measurements once fonts/Tailwind CDN finish layout
      window.addEventListener('load', function () {
        if (typeof window.AOS !== 'undefined') {
          window.AOS.refreshHard();
        }
      });
    } else if (!prefersReduced && 'IntersectionObserver' in window) {
      // Graceful fallback IntersectionObserver supporting both scroll up & down
      var aosElements = document.querySelectorAll('[data-aos]');
      aosElements.forEach(function (el) {
        el.classList.add('reveal-fallback');
      });

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            } else {
              entry.target.classList.remove('is-visible');
            }
          });
        },
        { threshold: 0.12 }
      );

      aosElements.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      document.querySelectorAll('[data-aos]').forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. Brand Logo Loader (assets/logo-surgsafe.png -> crisp SVG fallback)
     -------------------------------------------------------------------------- */
  function initBrandLogos() {
    var containers = document.querySelectorAll('[data-brand-logo]');
    containers.forEach(function (container) {
      var img = container.querySelector('[data-logo-img]');
      var fallback = container.querySelector('[data-logo-fallback]');
      if (!img || !fallback) return;

      function showImage() {
        img.classList.remove('hidden');
        fallback.classList.add('hidden');
      }

      function showFallback() {
        img.classList.add('hidden');
        fallback.classList.remove('hidden');
      }

      if (img.complete) {
        if (img.naturalWidth > 0) {
          showImage();
        } else {
          showFallback();
        }
      } else {
        img.addEventListener('load', showImage, { once: true });
        img.addEventListener('error', showFallback, { once: true });
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Sticky Navbar Glassmorphism & Scroll Spy
     -------------------------------------------------------------------------- */
  function initNavbar() {
    var navbar = document.getElementById('site-navbar');
    var navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    var sections = [];

    navLinks.forEach(function (link) {
      var targetId = link.getAttribute('href').slice(1);
      var section = document.getElementById(targetId);
      if (section) {
        sections.push({ id: targetId, el: section, link: link });
      }
    });

    function onScroll() {
      var scrollY = window.scrollY || window.pageYOffset;

      if (navbar) {
        if (scrollY > 14) {
          navbar.classList.add('is-scrolled');
        } else {
          navbar.classList.remove('is-scrolled');
        }
      }

      if (sections.length > 0) {
        var activeId = '';
        var offset = scrollY + 130;

        for (var i = 0; i < sections.length; i++) {
          if (sections[i].el.offsetTop <= offset) {
            activeId = sections[i].id;
          }
        }

        sections.forEach(function (item) {
          if (item.id === activeId) {
            item.link.classList.add('is-active', 'text-[#0B2545]');
            item.link.classList.remove('text-slate-600');
          } else {
            item.link.classList.remove('is-active', 'text-[#0B2545]');
            item.link.classList.add('text-slate-600');
          }
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------------------------------
     4. Accessible Mobile Menu Drawer
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');

    if (!toggleBtn || !mobileMenu) return;

    function setMenuState(isOpen) {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        mobileMenu.classList.remove('hidden');
        if (iconOpen) iconOpen.classList.add('hidden');
        if (iconClose) iconClose.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        if (iconOpen) iconOpen.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
      }
    }

    toggleBtn.addEventListener('click', function () {
      var currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!currentlyOpen);
    });

    mobileMenu.querySelectorAll('a, button[data-close-mobile]').forEach(function (item) {
      item.addEventListener('click', function () {
        setMenuState(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Detailed Interactive SurgSafe App Simulator
        - 3 WHO Phases + 5 Surgical Team Roles
        - Speech-to-Text Input Simulation
        - Real-Time Auto-Save Feedback
        - Offline-First Toggle & Local Sync Queue
     -------------------------------------------------------------------------- */
  function initChecklistSimulator() {
    var listContainer = document.getElementById('sim-checklist-items');
    if (!listContainer) return;

    var simTabs = document.querySelectorAll('.sim-tab');
    var phaseTitleEl = document.getElementById('sim-phase-title');
    var phaseSubtitleEl = document.getElementById('sim-phase-subtitle');
    var phaseBadgeEl = document.getElementById('sim-phase-badge');
    var progressBarEl = document.getElementById('sim-progress-bar');
    var progressTextEl = document.getElementById('sim-progress-text');
    var globalCountEl = document.getElementById('sim-global-count');
    var auditTimeEl = document.getElementById('sim-audit-time');
    var saveDotEl = document.getElementById('sim-save-dot');
    var verifyBtn = document.getElementById('sim-verify-btn');
    var simulatorCard = document.getElementById('sim-device-card');

    // Offline-First & Speech-to-Text DOM elements
    var offlineToggleBtn = document.getElementById('sim-offline-toggle');
    var offlineLabelEl = document.getElementById('sim-offline-label');
    var offlineDotEl = document.getElementById('sim-offline-dot');
    var syncBadgeEl = document.getElementById('sim-sync-badge');

    var noteInputEl = document.getElementById('sim-note-input');
    var micBtnEl = document.getElementById('sim-mic-btn');
    var micIconEl = document.getElementById('sim-mic-icon');
    var micWaveEl = document.getElementById('sim-mic-wave');
    var micStatusEl = document.getElementById('sim-mic-status');

    var phases = {
      'sign-in': {
        code: 'FASE 01',
        title: 'Sign In',
        subtitle: 'Sebelum Induksi Anestesi',
        note: 'Alergi tidak ada, akses IV 18G paten.',
        sampleDictation: 'Identitas pasien terkonfirmasi, site marking jelas, akses IV 18G paten, risiko perdarahan rendah.',
        items: [
          { id: 'si-1', label: 'Identitas pasien, lokasi, prosedur & persetujuan dikonfirmasi', role: 'Perawat Sirkuler', checked: true, time: '08:31' },
          { id: 'si-2', label: 'Area operasi telah ditandai (site marking) dengan jelas', role: 'Dokter Bedah', checked: true, time: '08:32' },
          { id: 'si-3', label: 'Mesin anestesi, obat & pulse oximeter berfungsi normal', role: 'Dokter & Penata Anestesi', checked: true, time: '08:34' },
          { id: 'si-4', label: 'Skrining alergi, jalan napas & risiko kehilangan darah', role: 'Dokter & Penata Anestesi', checked: false, time: '' }
        ]
      },
      'time-out': {
        code: 'FASE 02',
        title: 'Time Out',
        subtitle: 'Sebelum Insisi Kulit',
        note: '',
        sampleDictation: 'Seluruh 5 peran tim siap, antibiotik profilaksis Sefazolin 2g IV diberikan pukul 08:20 WIB.',
        items: [
          { id: 'to-1', label: 'Perkenalan nama & 5 peran tim kamar operasi selesai', role: 'Perawat Sirkuler', checked: true, time: '08:39' },
          { id: 'to-2', label: 'Konfirmasi ulang pasien, prosedur & lokasi insisi steril', role: 'Dokter Bedah & Asisten', checked: true, time: '08:40' },
          { id: 'to-3', label: 'Antibiotik profilaksis diberikan dalam 60 menit terakhir', role: 'Dokter & Penata Anestesi', checked: false, time: '' },
          { id: 'to-4', label: 'Sterilitas alat, indikator & pencitraan diagnostik siap', role: 'Perawat Instrumen', checked: false, time: '' }
        ]
      },
      'sign-out': {
        code: 'FASE 03',
        title: 'Sign Out',
        subtitle: 'Sebelum Pasien Keluar Kamar Operasi',
        note: '',
        sampleDictation: 'Hitung akhir kasa 20/20, instrumen dan jarum lengkap, spesimen patologi berlabel benar.',
        items: [
          { id: 'so-1', label: 'Konfirmasi verbal nama tindakan operasi yang dilaksanakan', role: 'Dokter Bedah', checked: true, time: '10:12' },
          { id: 'so-2', label: 'Penghitungan akhir instrumen, kasa & jarum dinyatakan lengkap', role: 'Perawat Instrumen', checked: false, time: '' },
          { id: 'so-3', label: 'Pelabelan spesimen patologi sesuai identitas pasien', role: 'Perawat Sirkuler', checked: false, time: '' },
          { id: 'so-4', label: 'Evaluasi alat & rencana pemulihan pascaoperasi dibahas', role: 'Asisten Bedah & Anestesi', checked: false, time: '' }
        ]
      }
    };

    var activePhaseKey = 'sign-in';
    var isOfflineMode = false;
    var pendingSyncCount = 0;
    var saveTimer = null;
    var dictationTimer = null;
    var isDictating = false;

    function formatClockShort() {
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, '0');
      var mm = String(now.getMinutes()).padStart(2, '0');
      return hh + ':' + mm;
    }

    function formatClockFull() {
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, '0');
      var mm = String(now.getMinutes()).padStart(2, '0');
      var ss = String(now.getSeconds()).padStart(2, '0');
      return hh + ':' + mm + ':' + ss;
    }

    function getGlobalStats() {
      var total = 0;
      var done = 0;
      Object.keys(phases).forEach(function (key) {
        phases[key].items.forEach(function (item) {
          total += 1;
          if (item.checked) done += 1;
        });
      });
      return { total: total, done: done };
    }

    function updateConnectivityUI() {
      if (!offlineToggleBtn || !offlineLabelEl || !offlineDotEl) return;

      if (isOfflineMode) {
        offlineToggleBtn.setAttribute('aria-pressed', 'true');
        offlineToggleBtn.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-400/20 text-amber-200 border border-amber-300/35 hover:bg-amber-400/30 transition-colors cursor-pointer';
        offlineDotEl.className = 'w-1.5 h-1.5 rounded-full bg-amber-300';
        offlineLabelEl.textContent = 'Offline-First (Lokal)';
      } else {
        offlineToggleBtn.setAttribute('aria-pressed', 'false');
        offlineToggleBtn.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#1D9A93]/20 text-[#5EEAD4] border border-[#1D9A93]/35 hover:bg-[#1D9A93]/30 transition-colors cursor-pointer';
        offlineDotEl.className = 'w-1.5 h-1.5 rounded-full bg-[#1D9A93]';
        offlineLabelEl.textContent = 'Online • Cloud Sync';
      }

      if (syncBadgeEl) {
        if (isOfflineMode) {
          syncBadgeEl.textContent = pendingSyncCount > 0 ? 'Antrean: ' + pendingSyncCount : 'Lokal DB';
          syncBadgeEl.className = 'font-semibold text-amber-600 tabular-nums';
        } else {
          syncBadgeEl.textContent = 'Cloud Sync ✓';
          syncBadgeEl.className = 'font-semibold text-[#168A84]';
        }
      }
    }

    function triggerAutoSave(reasonText) {
      if (saveTimer) window.clearTimeout(saveTimer);

      if (isOfflineMode) {
        pendingSyncCount += 1;
      }

      if (auditTimeEl) {
        auditTimeEl.textContent = isOfflineMode ? 'Menyimpan ke lokal...' : 'Menyimpan real-time...';
      }
      if (saveDotEl) {
        saveDotEl.className = 'w-1.5 h-1.5 rounded-full bg-[#1A73E8] animate-ping';
      }
      updateConnectivityUI();

      saveTimer = window.setTimeout(function () {
        if (auditTimeEl) {
          var prefix = isOfflineMode ? 'Tersimpan offline' : (reasonText || 'Tersimpan otomatis');
          auditTimeEl.textContent = prefix + ' • ' + formatClockFull();
        }
        if (saveDotEl) {
          saveDotEl.className = 'w-1.5 h-1.5 rounded-full ' + (isOfflineMode ? 'bg-amber-500' : 'bg-[#168A84]');
        }
      }, 320);
    }

    function stopDictation() {
      if (dictationTimer) {
        window.clearInterval(dictationTimer);
        dictationTimer = null;
      }
      isDictating = false;
      if (micBtnEl) {
        micBtnEl.setAttribute('aria-pressed', 'false');
        micBtnEl.classList.remove('bg-rose-600', 'hover:bg-rose-700', 'ring-4', 'ring-rose-500/20');
        micBtnEl.classList.add('bg-[#1A73E8]', 'hover:bg-[#1565D0]');
      }
      if (micIconEl) micIconEl.classList.remove('hidden');
      if (micWaveEl) micWaveEl.classList.add('hidden');
      if (micStatusEl) {
        micStatusEl.textContent = 'Ketuk mikrofon untuk input suara (Speech-to-Text)';
        micStatusEl.className = 'text-[10px] text-slate-400 mt-1';
      }
    }

    function startSimulatedDictation() {
      var phase = phases[activePhaseKey];
      if (!phase || !noteInputEl) return;

      stopDictation();
      isDictating = true;

      if (micBtnEl) {
        micBtnEl.setAttribute('aria-pressed', 'true');
        micBtnEl.classList.remove('bg-[#1A73E8]', 'hover:bg-[#1565D0]');
        micBtnEl.classList.add('bg-rose-600', 'hover:bg-rose-700', 'ring-4', 'ring-rose-500/20');
      }
      if (micIconEl) micIconEl.classList.add('hidden');
      if (micWaveEl) micWaveEl.classList.remove('hidden');
      if (micStatusEl) {
        micStatusEl.textContent = 'Mendengarkan suara klinis (Bahasa Indonesia)...';
        micStatusEl.className = 'text-[10px] font-semibold text-rose-600 mt-1';
      }

      var words = phase.sampleDictation.split(' ');
      var idx = 0;
      noteInputEl.value = '';
      phase.note = '';

      dictationTimer = window.setInterval(function () {
        if (idx < words.length) {
          phase.note = (phase.note ? phase.note + ' ' : '') + words[idx];
          noteInputEl.value = phase.note;
          noteInputEl.scrollLeft = noteInputEl.scrollWidth;
          idx += 1;
        } else {
          stopDictation();
          if (micStatusEl) {
            micStatusEl.textContent = 'Transkrip suara selesai & tersimpan otomatis ✓';
            micStatusEl.className = 'text-[10px] font-semibold text-[#168A84] mt-1';
          }
          triggerAutoSave('Transkrip suara tersimpan');
        }
      }, 150);
    }

    function renderPhase() {
      var phase = phases[activePhaseKey];
      if (!phase) return;

      simTabs.forEach(function (tab) {
        var key = tab.getAttribute('data-phase');
        var isSelected = key === activePhaseKey;
        tab.setAttribute('aria-selected', String(isSelected));

        var tabItems = phases[key].items;
        var tabAllDone = tabItems.every(function (it) { return it.checked; });
        var dot = tab.querySelector('[data-tab-dot]');
        if (dot) {
          dot.className = 'w-1.5 h-1.5 rounded-full ' + (tabAllDone ? 'bg-[#168A84]' : 'bg-slate-300');
        }
      });

      var completedCount = phase.items.filter(function (i) { return i.checked; }).length;
      var totalCount = phase.items.length;
      var percent = Math.round((completedCount / totalCount) * 100);
      var isPhaseComplete = completedCount === totalCount;

      if (phaseTitleEl) phaseTitleEl.textContent = phase.title;
      if (phaseSubtitleEl) phaseSubtitleEl.textContent = phase.subtitle;
      if (progressTextEl) progressTextEl.textContent = completedCount + '/' + totalCount + ' (' + percent + '%)';

      if (progressBarEl) {
        progressBarEl.style.width = percent + '%';
        if (isPhaseComplete) {
          progressBarEl.classList.remove('bg-[#1A73E8]');
          progressBarEl.classList.add('bg-[#168A84]');
        } else {
          progressBarEl.classList.remove('bg-[#168A84]');
          progressBarEl.classList.add('bg-[#1A73E8]');
        }
      }

      if (phaseBadgeEl) {
        if (isPhaseComplete) {
          phaseBadgeEl.textContent = 'Terverifikasi';
          phaseBadgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#168A84]/[0.12] text-[#168A84] border border-[#168A84]/25';
        } else {
          phaseBadgeEl.textContent = 'Verifikasi Aktif';
          phaseBadgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#1A73E8]/10 text-[#1A73E8] border border-[#1A73E8]/20';
        }
      }

      if (verifyBtn) {
        if (isPhaseComplete) {
          verifyBtn.textContent = 'Fase Terverifikasi — Ulangi Simulasi';
          verifyBtn.className = 'w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-2 bg-[#168A84] text-white hover:bg-[#13746F] shadow-sm';
        } else {
          verifyBtn.textContent = 'Verifikasi Seluruh Item ' + phase.title;
          verifyBtn.className = 'w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-2 bg-[#0B2545] text-white hover:bg-[#133661] shadow-sm';
        }
      }

      if (noteInputEl) {
        noteInputEl.value = phase.note || '';
      }

      var stats = getGlobalStats();
      if (globalCountEl) {
        globalCountEl.textContent = stats.done + '/' + stats.total + ' Item WHO';
      }

      // Render interactive checklist items
      listContainer.innerHTML = '';
      phase.items.forEach(function (item) {
        var row = document.createElement('button');
        row.type = 'button';
        row.setAttribute('data-checked', String(item.checked));
        row.setAttribute('aria-pressed', String(item.checked));
        row.className =
          'checklist-row w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer ' +
          (item.checked
            ? 'bg-[#F0F9F8] border-[#168A84]/30'
            : 'bg-white border-slate-200/90 hover:border-[#1A73E8]/40 hover:bg-slate-50/80');

        row.innerHTML =
          '<span class="checklist-box mt-0.5 shrink-0 w-[18px] h-[18px] rounded-md border flex items-center justify-center ' +
          (item.checked ? 'border-[#1A73E8] bg-[#1A73E8]' : 'border-slate-300 bg-white') +
          '">' +
          '<svg class="checklist-check w-3 h-3 text-white" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M4.5 10.5l3.5 3.5 7.5-8" />' +
          '</svg>' +
          '</span>' +
          '<span class="flex-1 min-w-0">' +
          '<span class="block text-[12px] leading-snug font-medium ' +
          (item.checked ? 'text-[#0B2545]' : 'text-slate-700') +
          '">' +
          item.label +
          '</span>' +
          '<span class="mt-0.5 flex items-center justify-between gap-2 text-[10px] font-medium">' +
          '<span class="' + (item.checked ? 'text-[#168A84]' : 'text-slate-400') + ' truncate">' +
          (item.checked ? 'Terkonfirmasi • ' : 'PIC: ') + item.role +
          '</span>' +
          (item.checked && item.time
            ? '<span class="shrink-0 text-slate-400 tabular-nums">' + item.time + '</span>'
            : '') +
          '</span>' +
          '</span>';

        row.addEventListener('click', function () {
          item.checked = !item.checked;
          item.time = item.checked ? formatClockShort() : '';
          triggerAutoSave('Tersimpan otomatis');
          renderPhase();
        });

        listContainer.appendChild(row);
      });
    }

    // Phase tab switching
    simTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var phaseKey = tab.getAttribute('data-phase');
        if (phases[phaseKey]) {
          stopDictation();
          activePhaseKey = phaseKey;
          renderPhase();
        }
      });
    });

    // Offline-First Toggle interaction
    if (offlineToggleBtn) {
      offlineToggleBtn.addEventListener('click', function () {
        isOfflineMode = !isOfflineMode;
        if (!isOfflineMode && pendingSyncCount > 0) {
          var synced = pendingSyncCount;
          pendingSyncCount = 0;
          updateConnectivityUI();
          if (auditTimeEl) {
            auditTimeEl.textContent = 'Menyinkronkan ' + synced + ' perubahan lokal...';
          }
          if (saveDotEl) {
            saveDotEl.className = 'w-1.5 h-1.5 rounded-full bg-[#1A73E8] animate-ping';
          }
          window.setTimeout(function () {
            if (auditTimeEl) {
              auditTimeEl.textContent = synced + ' data tersinkronisasi • ' + formatClockFull();
            }
            if (saveDotEl) {
              saveDotEl.className = 'w-1.5 h-1.5 rounded-full bg-[#168A84]';
            }
            updateConnectivityUI();
          }, 700);
        } else {
          updateConnectivityUI();
          if (auditTimeEl) {
            auditTimeEl.textContent = isOfflineMode
              ? 'Mode Offline aktif — data tetap aman di lokal'
              : 'Terhubung Cloud • Auto-save aktif';
          }
          if (saveDotEl) {
            saveDotEl.className = 'w-1.5 h-1.5 rounded-full ' + (isOfflineMode ? 'bg-amber-500' : 'bg-[#168A84]');
          }
        }
      });
    }

    // Speech-to-Text Microphone button
    if (micBtnEl) {
      micBtnEl.addEventListener('click', function () {
        if (isDictating) {
          stopDictation();
          triggerAutoSave('Catatan tersimpan');
        } else {
          startSimulatedDictation();
        }
      });
    }

    // Manual note typing with real-time auto-save
    if (noteInputEl) {
      noteInputEl.addEventListener('input', function () {
        if (isDictating) stopDictation();
        phases[activePhaseKey].note = noteInputEl.value;
        triggerAutoSave('Catatan tersimpan');
      });
    }

    // Quick verify / reset current phase button
    if (verifyBtn) {
      verifyBtn.addEventListener('click', function () {
        var currentItems = phases[activePhaseKey].items;
        var allChecked = currentItems.every(function (i) { return i.checked; });
        var nowStr = formatClockShort();
        currentItems.forEach(function (i) {
          i.checked = !allChecked;
          i.time = i.checked ? nowStr : '';
        });
        triggerAutoSave(allChecked ? 'Simulasi direset' : 'Fase tersimpan otomatis');
        renderPhase();
      });
    }

    // Jump from 3-Phase Cards into Hero Simulator
    document.querySelectorAll('[data-open-sim-phase]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var targetPhase = trigger.getAttribute('data-open-sim-phase');
        if (phases[targetPhase]) {
          stopDictation();
          activePhaseKey = targetPhase;
          renderPhase();
          if (simulatorCard) {
            simulatorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            simulatorCard.classList.add('ring-4', 'ring-[#168A84]/30');
            window.setTimeout(function () {
              simulatorCard.classList.remove('ring-4', 'ring-[#168A84]/30');
            }, 1200);
          }
        }
      });
    });

    // Jump from Feature Highlight to test Speech-to-Text or Offline-First directly in Simulator
    document.querySelectorAll('[data-sim-demo]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var action = trigger.getAttribute('data-sim-demo');
        if (simulatorCard) {
          simulatorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          simulatorCard.classList.add('ring-4', 'ring-[#1A73E8]/30');
          window.setTimeout(function () {
            simulatorCard.classList.remove('ring-4', 'ring-[#1A73E8]/30');
          }, 1200);
        }

        if (action === 'speech') {
          window.setTimeout(startSimulatedDictation, 450);
        } else if (action === 'offline' && offlineToggleBtn && !isOfflineMode) {
          window.setTimeout(function () {
            offlineToggleBtn.click();
          }, 450);
        }
      });
    });

    updateConnectivityUI();
    renderPhase();
  }

  /* --------------------------------------------------------------------------
     6. Download App Modal & Copy Email Helper
     -------------------------------------------------------------------------- */
  function initModalsAndUtilities() {
    var modal = document.getElementById('download-modal');
    var openButtons = document.querySelectorAll('[data-open-download-modal]');
    var closeButtons = document.querySelectorAll('[data-close-download-modal]');

    function openModal() {
      if (!modal) return;
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      var closeBtn = modal.querySelector('[data-close-download-modal]');
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    });

    closeButtons.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
          closeModal();
        }
      });
    }

    var copyButtons = document.querySelectorAll('[data-copy-email]');
    copyButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var email = btn.getAttribute('data-copy-email') || 'surgsafe.id@gmail.com';
        var labelEl = btn.querySelector('[data-copy-label]');
        var originalText = labelEl ? labelEl.textContent : '';

        function showCopied() {
          if (labelEl) {
            labelEl.textContent = 'Email Disalin!';
            window.setTimeout(function () {
              labelEl.textContent = originalText;
            }, 2000);
          }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(showCopied).catch(function () {
            showCopied();
          });
        } else {
          var tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand('copy');
          } catch (err) {
            // noop
          }
          document.body.removeChild(tempInput);
          showCopied();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap on DOMContentLoaded
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initBrandLogos();
    initScrollAnimations();
    initNavbar();
    initMobileMenu();
    initChecklistSimulator();
    initModalsAndUtilities();
  });
})();
