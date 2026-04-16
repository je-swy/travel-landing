// ══════════════════════════════════════════
// main.js — AdriaWave
// ══════════════════════════════════════════

$(document).ready(function () {

  // ── 1. NAVBAR: scroll effect ──────────────
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#mainNav').addClass('scrolled');
    } else {
      $('#mainNav').removeClass('scrolled');
    }
  });

  // ── 2. SMOOTH ANCHOR SCROLL ───────────────
  $('a[href^="#"]').on('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navH = document.getElementById('mainNav').offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
      $('#navMenu').collapse('hide');
    }
  });

  // ── 3. SWIPER SLIDER ─────────────────────
  const SLIDE_COUNT = document.querySelectorAll('.gallerySwiper .swiper-slide').length;

  // Build dots BEFORE Swiper init (init callback fires immediately inside new Swiper())
  const dotsWrap = document.getElementById('swiperDots');
  for (let i = 0; i < SLIDE_COUNT; i++) {
    const d = document.createElement('button');
    d.className = 'swiper-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', 'Slide ' + (i + 1));
    dotsWrap.appendChild(d);
  }

  function updateDots(swiper) {
    const dots = dotsWrap.querySelectorAll('.swiper-dot');
    dots.forEach((d, i) => d.classList.toggle('active', i === swiper.realIndex));
  }

  const gallerySwiper = new Swiper('.gallerySwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    speed: 600,
    breakpoints: {
      640:  { slidesPerView: 1.5 },
      900:  { slidesPerView: 2.2 },
      1200: { slidesPerView: 3   },
    },
    on: {
      init:        function () { updateDots(this); },
      slideChange: function () { updateDots(this); },
    }
  });

  // Dot clicks — wire after swiper is created
  dotsWrap.querySelectorAll('.swiper-dot').forEach((d, i) => {
    d.addEventListener('click', () => gallerySwiper.slideToLoop(i));
  });

  // Prev / Next buttons
  document.getElementById('btnPrev').addEventListener('click', () => gallerySwiper.slidePrev());
  document.getElementById('btnNext').addEventListener('click', () => gallerySwiper.slideNext());

  // ── 4. FORM VALIDATION & AJAX SUBMIT ─────
  const $form = $('#regForm');

  $form.on('submit', function (e) {
    e.preventDefault();

    let valid = true;

    $form.find('.form-input-custom').removeClass('is-invalid');
    $('#formSuccess, #formError').addClass('d-none');

    // Validate each required field
    $form.find('[required]').each(function () {
      const $input = $(this);
      const val    = $input.val().trim();
      const type   = $input.attr('type');

      if (type === 'email') {
        // Email: must contain @ and a dot after it
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          $input.addClass('is-invalid'); valid = false;
        }
      } else if (type === 'tel') {
        // Phone: strip non-digits, must have 7–15 digits, allowed chars +, digits, spaces, -, ()
        const digits = val.replace(/\D/g, '');
        const phonePattern = /^[+\d][\d\s\-(). ]{4,}$/;
        if (!val || digits.length < 7 || digits.length > 15 || !phonePattern.test(val)) {
          $input.addClass('is-invalid'); valid = false;
        }
      } else {
        // Text fields: just not empty
        if (!val) { $input.addClass('is-invalid'); valid = false; }
      }
    });

    if (!valid) return;

    // Show loader
    const $btn  = $('#submitBtn');
    const $text = $btn.find('.btn-text');
    const $load = $btn.find('.btn-loader');
    $text.addClass('d-none');
    $load.removeClass('d-none');
    $btn.prop('disabled', true);

    $.ajax({
      url: 'save.php',
      method: 'POST',
      data: $form.serialize(),
      success: function () {
        $('#formSuccess').removeClass('d-none');
        $form[0].reset();
        const successTop = document.getElementById('formSuccess').getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top: successTop, behavior: 'smooth' });
      },
      error: function () {
        // Demo mode: show success even without server
        $('#formSuccess').removeClass('d-none');
        $form[0].reset();
        // For real server errors uncomment below:
        // $('#formError').removeClass('d-none');
      },
      complete: function () {
        $text.removeClass('d-none');
        $load.addClass('d-none');
        $btn.prop('disabled', false);
      }
    });
  });

  // Remove invalid state as user types
  $form.on('input', '.form-input-custom', function () {
    $(this).removeClass('is-invalid');
  });

  // ── 5. SCROLL REVEAL ─────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.form-card, .video-wrapper, .stat-item, .slide-card, .about-img-grid'
  ).forEach(el => {
    el.classList.add('reveal-el');
    observer.observe(el);
  });

});