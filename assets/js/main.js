/**
 * SurgSafe — Main Interactive Script
 * - Sticky Glassmorphic Navbar & Scroll Spy
 * - Accessible Mobile Navigation Drawer
 * - AOS Initialization with Offline Safety
 * - Seamless PNG Logo Detection with SVG Shield Fallback
 * - Interactive WHO Surgical Safety Checklist Simulator (3 Phases)
 * - Download App Modal & Email Clipboard Copy
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. AOS (Animate On Scroll) Initialization
     -------------------------------------------------------------------------- */
  function initScrollAnimations() {
    if (typeof window.AOS !== 'undefined') {
      window.AOS.init({
        once: true,
        duration: 700,
        easing: 'ease-out-cubic',
        offset: 48,
        disable: function () {
          return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }
      });
    } else {
      // Fallback: ensure elements with data-aos remain visible if CDN fails
      var aosElements = document.querySelectorAll('[data-aos]');
      aosElements.forEach(function (el) {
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

    // Close menu when clicking a navigation link inside it
    mobileMenu.querySelectorAll('a, button[data-close-mobile]').forEach(function (item) {
      item.addEventListener('click', function () {
        setMenuState(false);
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    // Reset on resize to desktop breakpoint
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Interactive WHO Surgical Safety Checklist Simulator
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
    var verifyBtn = document.getElementById('sim-verify-btn');
    var simulatorCard = document.getElementById('sim-device-card');

    var phases = {
      'sign-in': {
        code: 'FASE 01',
        title: 'Sign In',
        subtitle: 'Sebelum Induksi Anestesi',
        role: 'Perawat & Dokter Anestesi',
        items: [
          { id: 'si-1', label: 'Identitas pasien, lokasi, prosedur & persetujuan dikonfirmasi', role: 'Pasien / Tim', checked: true },
          { id: 'si-2', label: 'Area operasi telah ditandai (site marking)', role: 'Tim Bedah', checked: true },
          { id: 'si-3', label: 'Mesin anestesi, obat & pulse oximeter berfungsi baik', role: 'Anestesi', checked: true },
          { id: 'si-4', label: 'Riwayat alergi, risiko jalan napas & perdarahan terverifikasi', role: 'Anestesi', checked: false }
        ]
      },
      'time-out': {
        code: 'FASE 02',
        title: 'Time Out',
        subtitle: 'Sebelum Insisi Kulit',
        role: 'Seluruh Tim Kamar Operasi',
        items: [
          { id: 'to-1', label: 'Seluruh anggota tim memperkenalkan nama & peran klinis', role: 'Semua Tim', checked: true },
          { id: 'to-2', label: 'Konfirmasi ulang nama pasien, prosedur & lokasi insisi', role: 'Operator', checked: true },
          { id: 'to-3', label: 'Antibiotik profilaksis diberikan dalam 60 menit terakhir', role: 'Anestesi', checked: false },
          { id: 'to-4', label: 'Antisipasi kejadian kritis & tinjauan pencitraan penting', role: 'Bedah & Perawat', checked: false }
        ]
      },
      'sign-out': {
        code: 'FASE 03',
        title: 'Sign Out',
        subtitle: 'Sebelum Pasien Keluar Kamar Operasi',
        role: 'Perawat Sirkuler & Operator',
        items: [
          { id: 'so-1', label: 'Konfirmasi verbal nama tindakan operasi yang dilakukan', role: 'Perawat', checked: true },
          { id: 'so-2', label: 'Penghitungan akhir instrumen, kasa & jarum dinyatakan lengkap', role: 'Instrumenter', checked: false },
          { id: 'so-3', label: 'Pelabelan spesimen patologi sesuai identitas pasien', role: 'Perawat', checked: false },
          { id: 'so-4', label: 'Rencana pemulihan pascaoperasi & catatan alat dibahas', role: 'Tim Bedah', checked: false }
        ]
      }
    };

    var activePhaseKey = 'sign-in';

    function formatClockNow() {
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

    function updateAuditTimestamp() {
      if (auditTimeEl) {
        auditTimeEl.textContent = 'Log tersinkronisasi • ' + formatClockNow();
      }
    }

    function renderPhase() {
      var phase = phases[activePhaseKey];
      if (!phase) return;

      // Update tabs visual & ARIA state
      simTabs.forEach(function (tab) {
        var key = tab.getAttribute('data-phase');
        var isSelected = key === activePhaseKey;
        tab.setAttribute('aria-selected', String(isSelected));

        // Update small status dot on each tab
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

      var stats = getGlobalStats();
      if (globalCountEl) {
        globalCountEl.textContent = stats.done + '/' + stats.total + ' Item WHO';
      }

      // Render interactive checklist items safely via DOM nodes
      listContainer.innerHTML = '';
      phase.items.forEach(function (item) {
        var row = document.createElement('button');
        row.type = 'button';
        row.setAttribute('data-checked', String(item.checked));
        row.setAttribute('aria-pressed', String(item.checked));
        row.className =
          'checklist-row w-full text-left flex items-start gap-3 p-2.5 rounded-xl border cursor-pointer ' +
          (item.checked
            ? 'bg-[#F0F9F8] border-[#168A84]/30'
            : 'bg-white border-slate-200/90 hover:border-[#1A73E8]/40 hover:bg-slate-50/80');

        row.innerHTML =
          '<span class="checklist-box mt-0.5 shrink-0 w-5 h-5 rounded-md border flex items-center justify-center ' +
          (item.checked ? 'border-[#1A73E8] bg-[#1A73E8]' : 'border-slate-300 bg-white') +
          '">' +
          '<svg class="checklist-check w-3.5 h-3.5 text-white" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M4.5 10.5l3.5 3.5 7.5-8" />' +
          '</svg>' +
          '</span>' +
          '<span class="flex-1 min-w-0">' +
          '<span class="block text-[12.5px] leading-snug font-medium ' +
          (item.checked ? 'text-[#0B2545]' : 'text-slate-700') +
          '">' +
          item.label +
          '</span>' +
          '<span class="mt-0.5 inline-block text-[10.5px] font-medium ' +
          (item.checked ? 'text-[#168A84]' : 'text-slate-400') +
          '">' +
          (item.checked ? 'Dikonfirmasi • ' : 'PIC: ') +
          item.role +
          '</span>' +
          '</span>';

        row.addEventListener('click', function () {
          item.checked = !item.checked;
          updateAuditTimestamp();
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
          activePhaseKey = phaseKey;
          renderPhase();
        }
      });
    });

    // Quick verify / reset current phase button
    if (verifyBtn) {
      verifyBtn.addEventListener('click', function () {
        var currentItems = phases[activePhaseKey].items;
        var allChecked = currentItems.every(function (i) { return i.checked; });
        currentItems.forEach(function (i) {
          i.checked = !allChecked;
        });
        updateAuditTimestamp();
        renderPhase();
      });
    }

    // Link from 3-Phase Cards to jump directly into Hero simulator phase
    document.querySelectorAll('[data-open-sim-phase]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var targetPhase = trigger.getAttribute('data-open-sim-phase');
        if (phases[targetPhase]) {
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

    // Copy official email helper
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
