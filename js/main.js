/**
 * Repify - Official Landing Page Interactive Engine
 * Zero-dependency ES6 script for GitHub Pages
 */

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initMobileNav();
  initHeroScreenDock();
  initExerciseTabs();
  initPlanFilters();
  initCalculators();
  initLightbox();
  initQRModal();
  initFAQ();
  initBackToTop();
});

/* ==========================================================================
   Smooth Anchor Scrolling
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#' || anchor.classList.contains('btn-qr-trigger')) return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        const headerOffset = 76;
        const offsetPos = targetElem.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPos, behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backdrop = document.querySelector('.nav-backdrop');
  const closeBtn = document.querySelector('.nav-close-btn');

  if (!toggleBtn || !navLinks) return;

  function openNav() {
    navLinks.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
  }

  function closeNav() {
    navLinks.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.contains('active') ? closeNav() : openNav();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeNav);
  if (backdrop) backdrop.addEventListener('click', closeNav);

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) closeNav();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && navLinks.classList.contains('active')) closeNav();
  });
}

/* ==========================================================================
   Hero Interactive Screen Dock
   ========================================================================== */
function initHeroScreenDock() {
  const tabs = document.querySelectorAll('.hero-screen-nav .stage-tab');
  const previewImg = document.getElementById('heroPreviewImg');
  const frame = document.getElementById('heroScreenFrame');
  if (!tabs.length || !previewImg) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('is-active')) return;
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      const nextSrc = tab.dataset.img;
      const nextAlt = tab.dataset.alt || 'Repify app preview';
      const nextIdx = tab.dataset.index || '0';

      previewImg.classList.add('is-swapping');
      window.setTimeout(() => {
        previewImg.src = nextSrc;
        previewImg.alt = nextAlt;
        if (frame) frame.dataset.lightboxIndex = nextIdx;
        previewImg.classList.remove('is-swapping');
      }, 120);
    });
  });
}

/* ==========================================================================
   Interactive Exercise Showcase (Real Catalog Data + Looping Videos)
   ========================================================================== */
const EXERCISE_DATA = {
  chest: {
    title: 'Barbell Bench Press (Flat)',
    equipment: 'Barbell',
    targetMuscle: 'Chest (Pectorals)',
    secondaryMuscles: 'Triceps, Shoulders',
    video: 'assets/videos/chest.mp4',
    poster: 'assets/videos/chest_poster.webp',
    muscleImg: 'assets/muscles/pectoralis_major.webp',
    bg: '#e4eaf0',
    instructions: [
      'Lie flat on a bench and grip the barbell slightly wider than shoulder-width apart.',
      'Unrack the bar and hold it directly above your chest with arms extended.',
      'Lower the bar to your mid-chest by bending your elbows at roughly 45 degrees.',
      'Press the bar back up to the starting position under full control.'
    ],
    coachAdvice: 'Pin your shoulder blades into the pad and drive your feet into the floor while pressing cleanly up toward eye level.'
  },
  back: {
    title: 'Seated Row Machine',
    equipment: 'Cable / Machine',
    targetMuscle: 'Lats (Back)',
    secondaryMuscles: 'Rhomboids, Biceps, Rear Delts',
    video: 'assets/videos/back.mp4',
    poster: 'assets/videos/back_poster.webp',
    muscleImg: 'assets/muscles/latissimus_dorsi.webp',
    bg: '#e4eaf0',
    instructions: [
      'Sit at a cable row machine with feet on the footrests and knees slightly bent.',
      'Grasp the handles with an overhand or neutral grip and sit upright.',
      'Pull the handles toward your lower chest, squeezing your shoulder blades together.',
      'Pause briefly, then extend your arms back to the starting position.'
    ],
    coachAdvice: 'Keep your chest proud and sweep your elbows smoothly behind your ribs without rounding your lower back on the return.'
  },
  shoulders: {
    title: 'Standing Dumbbell Shoulder Press',
    equipment: 'Dumbbell',
    targetMuscle: 'Delts (Shoulders)',
    secondaryMuscles: 'Triceps, Traps, Core',
    video: 'assets/videos/shoulders.mp4',
    poster: 'assets/videos/shoulders_poster.webp',
    muscleImg: 'assets/muscles/deltoids.webp',
    bg: '#e4eaf0',
    instructions: [
      'Stand shoulder-width apart holding a dumbbell in each hand at shoulder height, palms forward.',
      'Brace your core and press both dumbbells overhead until arms are extended.',
      'Slowly lower the dumbbells back to shoulder height.',
      'Avoid arching your lower back as you press.'
    ],
    coachAdvice: 'Zip up your midsection, lightly tuck your tailbone, and press both bells until your arms align beside your ears.'
  },
  arms: {
    title: 'Barbell Curl (Standard)',
    equipment: 'Barbell',
    targetMuscle: 'Biceps',
    secondaryMuscles: 'Forearms, Shoulders',
    video: 'assets/videos/arms.mp4',
    poster: 'assets/videos/arms_poster.webp',
    muscleImg: 'assets/muscles/biceps_brachii.webp',
    bg: '#e4eaf0',
    instructions: [
      'Stand upright holding a barbell with an underhand grip, hands shoulder-width apart.',
      'Keep your elbows close to your torso and upper arms stationary.',
      'Curl the barbell upward until the bar reaches shoulder level.',
      'Pause at the top, squeeze your biceps, then lower slowly.'
    ],
    coachAdvice: 'Glue your elbows near your sides and keep your ribs stacked over your hips to isolate the biceps cleanly.'
  },
  abs: {
    title: 'Hanging Leg Raise',
    equipment: 'Body Weight',
    targetMuscle: 'Abs (Rectus Abdominis)',
    secondaryMuscles: 'Hip Flexors, Obliques, Lats',
    video: 'assets/videos/abs.mp4',
    poster: 'assets/videos/abs_poster.webp',
    muscleImg: 'assets/muscles/rectus_abdominis.webp',
    bg: '#e4eaf0',
    instructions: [
      'Hang from a pull-up bar with an overhand grip, arms extended and feet off the floor.',
      'Engage your core to keep your body steady and minimize swinging.',
      'Raise your legs upward until thighs are parallel to the floor or higher.',
      'Lower slowly back to the start position and repeat.'
    ],
    coachAdvice: 'Slightly engage your lats to stop sway, and tilt your pelvis upward past parallel so your abs drive the rep.'
  },
  legs: {
    title: 'Barbell Back Squat',
    equipment: 'Barbell',
    targetMuscle: 'Quads (Legs)',
    secondaryMuscles: 'Glutes, Upper Legs, Lower Back',
    video: 'assets/videos/legs.mp4',
    poster: 'assets/videos/legs_poster.webp',
    muscleImg: 'assets/muscles/quadriceps.webp',
    bg: '#e4eaf0',
    instructions: [
      'Position a barbell on your upper traps and step back with feet shoulder-width apart.',
      'Point toes slightly out, keeping your chest up and core braced.',
      'Descend by bending knees and pushing hips back until thighs are parallel to the floor.',
      'Drive through your heels to stand tall again.'
    ],
    coachAdvice: 'Screw both feet into the floor and brace your midsection before unlocking your hips—think about spreading the floor apart on the way up.'
  },
  cardio: {
    title: 'Jumping Jack',
    equipment: 'Body Weight',
    targetMuscle: 'Full Body / Quads',
    secondaryMuscles: 'Shoulders, Calves, Glutes',
    video: 'assets/videos/cardio.mp4',
    poster: 'assets/videos/cardio_poster.webp',
    muscleImg: 'assets/muscles/quadriceps.webp',
    bg: '#e3e8ed',
    instructions: [
      'Stand with feet together and arms resting by your sides.',
      'Jump feet slightly wider than shoulder-width while raising arms overhead.',
      'Pause briefly at the top, then jump back to the start while lowering arms.',
      'Keep a smooth, rhythmic pace throughout the set.'
    ],
    coachAdvice: 'Think of two steady beats: open your arms and legs together on beat one, and return cleanly on beat two.'
  }
};

function initExerciseTabs() {
  const tabs = document.querySelectorAll('.exercise-categories .tab-btn');
  const titleEl = document.getElementById('exTitle');
  const equipEl = document.getElementById('exEquipment');
  const targetEl = document.getElementById('exTargetMuscle');
  const primaryEl = document.getElementById('exPrimaryMuscle');
  const secondaryEl = document.getElementById('exSecondaryMuscle');
  const videoEl = document.getElementById('exVideo');
  const mediaFrame = document.getElementById('exMediaFrame');
  const muscleImgEl = document.getElementById('exMuscleImg');
  const instructionsEl = document.getElementById('exInstructions');
  const coachEl = document.getElementById('exCoachTip');

  if (!tabs.length || !titleEl) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const data = EXERCISE_DATA[tab.dataset.category];
      if (!data) return;

      titleEl.textContent = data.title;
      equipEl.textContent = data.equipment;
      targetEl.textContent = data.targetMuscle;
      if (primaryEl) primaryEl.textContent = data.targetMuscle;
      secondaryEl.textContent = data.secondaryMuscles;
      muscleImgEl.src = data.muscleImg;
      muscleImgEl.alt = `${data.targetMuscle} muscle illustration`;
      if (mediaFrame) mediaFrame.style.background = data.bg;
      if (coachEl) coachEl.textContent = data.coachAdvice;

      if (videoEl) {
        videoEl.poster = data.poster;
        videoEl.src = data.video;
        videoEl.load();
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }

      instructionsEl.innerHTML = '';
      data.instructions.forEach((step) => {
        const li = document.createElement('li');
        li.textContent = step;
        instructionsEl.appendChild(li);
      });
    });
  });
}

/* ==========================================================================
   Workout Plans Filter Pills (All 16 Real Curated Programs)
   ========================================================================== */
function initPlanFilters() {
  const pills = document.querySelectorAll('.plan-filters .filter-pill');
  const cards = document.querySelectorAll('.plans-grid .plan-card');
  if (!pills.length || !cards.length) return;

  function applyFilter(filter) {
    cards.forEach((card) => {
      const cat = card.dataset.category;
      const featured = card.dataset.featured === 'true';
      let show = false;
      if (filter === 'featured') {
        show = featured;
      } else if (filter === 'all') {
        show = true;
      } else {
        show = cat === filter;
      }
      card.style.display = show ? 'flex' : 'none';
    });
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');
      applyFilter(pill.dataset.filter);
    });
  });

  applyFilter('featured');
}

/* ==========================================================================
   Interactive Fitness Calculators (BMI, Calories & Macros, 1RM)
   ========================================================================== */
function initCalculators() {
  const calcTabs = document.querySelectorAll('.calc-tab-btn');
  const calcPanes = document.querySelectorAll('.calc-pane');

  calcTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      calcTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      calcPanes.forEach((p) => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  // BMI Calculator
  const bmiForm = document.getElementById('bmiForm');
  const bmiResult = document.getElementById('bmiResultBox');
  const bmiScoreEl = document.getElementById('bmiScore');
  const bmiCatEl = document.getElementById('bmiCategory');
  const bmiMsgEl = document.getElementById('bmiMessage');
  const unitBtns = document.querySelectorAll('.bmi-unit-btn');
  let bmiUnit = 'metric';

  unitBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      unitBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      bmiUnit = btn.dataset.unit;
      document.querySelectorAll('.field-metric').forEach((f) => {
        f.style.display = bmiUnit === 'metric' ? 'flex' : 'none';
      });
      document.querySelectorAll('.field-imperial').forEach((f) => {
        f.style.display = bmiUnit === 'imperial' ? 'flex' : 'none';
      });
    });
  });

  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let bmi = 0;

      if (bmiUnit === 'metric') {
        const cm = parseFloat(document.getElementById('bmiHeightCm').value);
        const kg = parseFloat(document.getElementById('bmiWeightKg').value);
        if (!cm || !kg || cm < 100 || cm > 250 || kg < 20 || kg > 250) {
          alert('Enter a valid height (100–250 cm) and weight (20–250 kg).');
          return;
        }
        const m = cm / 100;
        bmi = kg / (m * m);
      } else {
        const ft = parseFloat(document.getElementById('bmiHeightFt').value) || 0;
        const inch = parseFloat(document.getElementById('bmiHeightIn').value) || 0;
        const lbs = parseFloat(document.getElementById('bmiWeightLbs').value);
        const totalIn = ft * 12 + inch;
        if (totalIn < 36 || totalIn > 100 || !lbs || lbs < 45 || lbs > 550) {
          alert('Enter a valid height and weight.');
          return;
        }
        bmi = (lbs * 703) / (totalIn * totalIn);
      }

      bmiScoreEl.textContent = bmi.toFixed(1);
      let cat = 'Healthy Weight';
      let color = '#10b981';
      let msg = 'You are in the healthy adult range. Focus on progressive training and consistent nutrition inside Repify.';

      if (bmi < 18.5) {
        cat = 'Underweight';
        color = '#38bdf8';
        msg = 'Consider a gradual calorie surplus with the Mass Gain Program and Healthy Weight Gain meal guide in Repify.';
      } else if (bmi >= 25 && bmi < 30) {
        cat = 'Overweight';
        color = '#fb923c';
        msg = 'Pair structured strength work with the Lean Fat Loss meal guide and steady daily steps.';
      } else if (bmi >= 30) {
        cat = 'Obese Range';
        color = '#f87171';
        msg = 'Start with approachable full-body sessions and sustainable calorie control. Consult a physician before major changes.';
      }

      bmiScoreEl.style.color = color;
      bmiCatEl.textContent = cat;
      bmiCatEl.style.color = color;
      bmiMsgEl.textContent = msg;
      bmiResult.classList.add('visible');
    });
  }

  // Daily Calories, Macros & Water (Mifflin-St Jeor TDEE)
  const calForm = document.getElementById('calorieForm');
  const calResult = document.getElementById('calorieResultBox');
  if (calForm) {
    calForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const sex = document.getElementById('calSex').value;
      const age = parseFloat(document.getElementById('calAge').value);
      const cm = parseFloat(document.getElementById('calHeight').value);
      const kg = parseFloat(document.getElementById('calWeight').value);
      const activity = parseFloat(document.getElementById('calActivity').value);
      const goal = document.getElementById('calGoal').value;

      if (!age || !cm || !kg || age < 14 || age > 90 || cm < 120 || cm > 240 || kg < 30 || kg > 220) {
        alert('Check age (14–90), height (120–240 cm), and weight (30–220 kg).');
        return;
      }

      const bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161);
      const tdee = bmr * activity;
      let targetCalories = tdee;
      let proteinFactor = 1.8;
      if (goal === 'loss') {
        targetCalories = tdee - 450;
        proteinFactor = 2.0;
      } else if (goal === 'gain') {
        targetCalories = tdee + 300;
        proteinFactor = 1.9;
      }
      targetCalories = Math.max(1200, Math.round(targetCalories));
      const proteinG = Math.round(kg * proteinFactor);
      const fatG = Math.round((targetCalories * 0.25) / 9);
      const carbsG = Math.max(50, Math.round((targetCalories - proteinG * 4 - fatG * 9) / 4));
      const waterL = (kg * 0.035).toFixed(1);

      document.getElementById('calScore').textContent = `${targetCalories.toLocaleString()} kcal`;
      document.getElementById('calProtein').textContent = `${proteinG}g`;
      document.getElementById('calCarbs').textContent = `${carbsG}g`;
      document.getElementById('calFats').textContent = `${fatG}g`;
      document.getElementById('calMessage').textContent =
        `Estimated water target: ${waterL} L / day. Inside Repify, all 7 calculators sync live with your saved profile stats offline.`;
      calResult.classList.add('visible');
    });
  }

  // 1RM Estimator (Epley Formula matching Repify's Strength / Muscle / Endurance zones)
  const rmForm = document.getElementById('oneRmForm');
  const rmResult = document.getElementById('oneRmResultBox');
  if (rmForm) {
    rmForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById('rmWeight').value);
      const reps = parseInt(document.getElementById('rmReps').value, 10);
      const unit = document.getElementById('rmUnit').value;

      if (!weight || weight <= 0 || !reps || reps < 1 || reps > 30) {
        alert('Enter a positive lift weight and reps between 1 and 30.');
        return;
      }

      const oneRm = reps === 1 ? weight : weight * (1 + reps / 30);
      document.getElementById('rmScore').textContent = `${Math.round(oneRm)} ${unit}`;
      document.getElementById('rmStrength').textContent = `${Math.round(oneRm * 0.85)} ${unit}`;
      document.getElementById('rmHypertrophy').textContent = `${Math.round(oneRm * 0.72)} ${unit}`;
      document.getElementById('rmEndurance').textContent = `${Math.round(oneRm * 0.6)} ${unit}`;
      rmResult.classList.add('visible');
    });
  }
}

/* ==========================================================================
   Screenshot Gallery Lightbox
   ========================================================================== */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const imgEl = document.getElementById('lightboxImg');
  const captionEl = document.getElementById('lightboxCaption');
  const countEl = document.getElementById('lightboxCount');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const backdrop = lightbox ? lightbox.querySelector('.lightbox-backdrop') : null;

  if (!lightbox || !imgEl) return;

  const cards = Array.from(document.querySelectorAll('.gallery-grid .screen-card'));
  const slides = cards.map((card) => {
    const img = card.querySelector('img');
    return {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt'),
      title: card.dataset.title || img.getAttribute('alt')
    };
  });

  if (!slides.length) return;
  let current = 0;

  function render(index) {
    current = (index + slides.length) % slides.length;
    const item = slides[current];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = item.title;
    countEl.textContent = `${current + 1} / ${slides.length}`;
  }

  function open(index) {
    render(index);
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
  }

  cards.forEach((card, idx) => {
    const trigger = card.querySelector('.screen-trigger');
    if (trigger) trigger.addEventListener('click', () => open(idx));
  });

  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.lightboxIndex, 10) || 0;
      open(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => render(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => render(current + 1));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') render(current - 1);
    if (e.key === 'ArrowRight') render(current + 1);
  });
}

/* ==========================================================================
   QR Code Download Modal
   ========================================================================== */
function initQRModal() {
  const triggers = document.querySelectorAll('.btn-qr-trigger');
  const modal = document.querySelector('.modal-overlay');
  const closeBtn = document.querySelector('.modal-close-btn');
  if (!modal) return;

  function open(e) {
    e.preventDefault();
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  function close() {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  triggers.forEach((btn) => btn.addEventListener('click', open));
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) close();
  });
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      faqItems.forEach((other) => {
        other.classList.remove('active');
        const q = other.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!wasActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   Back to Top Floating Button
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggle = () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  };

  window.addEventListener('scroll', toggle, { passive: true });
  toggle();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

