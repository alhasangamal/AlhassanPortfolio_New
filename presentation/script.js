/* ═══════════════════════════════════════════════════════
   PRESENTATION — SLIDE NAVIGATION & INTERACTIONS
   ═══════════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ─── DOM REFS ───
    const slides = document.querySelectorAll('.slide');
    const progressBar = document.getElementById('progressBar');
    const currentSlideNum = document.getElementById('currentSlideNum');
    const totalSlidesEl = document.getElementById('totalSlides');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const keyboardHint = document.getElementById('keyboardHint');
    const typingTitle = document.getElementById('typingTitle');

    const TOTAL = slides.length;
    let current = 0;
    let isAnimating = false;

    // ─── INIT ───
    totalSlidesEl.textContent = String(TOTAL).padStart(2, '0');
    updateUI();
    startTypingEffect();

    // Hide keyboard hint after 6s
    setTimeout(() => {
        if (keyboardHint) keyboardHint.classList.add('hidden');
    }, 6000);

    // ─── NAVIGATION ───
    function goTo(index, direction) {
        if (isAnimating || index === current || index < 0 || index >= TOTAL) return;
        isAnimating = true;

        const prevSlide = slides[current];
        const nextSlide = slides[index];

        // Remove all transition classes first
        prevSlide.classList.remove('active', 'exit-left');
        nextSlide.classList.remove('active', 'exit-left');

        if (direction === 'forward') {
            prevSlide.style.transform = 'translateX(-60px)';
            prevSlide.style.opacity = '0';
            nextSlide.style.transform = 'translateX(60px)';
        } else {
            prevSlide.style.transform = 'translateX(60px)';
            prevSlide.style.opacity = '0';
            nextSlide.style.transform = 'translateX(-60px)';
        }

        // Force reflow
        void nextSlide.offsetWidth;

        // Activate next slide
        nextSlide.classList.add('active');
        nextSlide.style.transform = '';
        nextSlide.style.opacity = '';

        current = index;
        updateUI();

        // Animate skill bars if on skills slide
        if (current === 4) animateSkillBars();

        setTimeout(() => {
            prevSlide.style.transform = '';
            prevSlide.style.opacity = '';
            isAnimating = false;
        }, 700);
    }

    function next() {
        if (current < TOTAL - 1) goTo(current + 1, 'forward');
    }

    function prev() {
        if (current > 0) goTo(current - 1, 'backward');
    }

    function updateUI() {
        currentSlideNum.textContent = String(current + 1).padStart(2, '0');
        const progress = ((current + 1) / TOTAL) * 100;
        progressBar.style.width = progress + '%';
    }

    // ─── EVENT LISTENERS ───
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            next();
        }
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
        }
        if (e.key === 'Home') {
            e.preventDefault();
            goTo(0, 'backward');
        }
        if (e.key === 'End') {
            e.preventDefault();
            goTo(TOTAL - 1, 'forward');
        }
    });

    // Touch / Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 60) {
            if (diff > 0) next();
            else prev();
        }
    }, { passive: true });

    // Mouse wheel support
    let wheelCooldown = false;
    document.addEventListener('wheel', (e) => {
        if (wheelCooldown) return;
        wheelCooldown = true;

        // Only navigate if the slide is not scrollable, or is scrolled to edges
        const activeSlide = slides[current];
        const atTop = activeSlide.scrollTop <= 5;
        const atBottom = activeSlide.scrollTop + activeSlide.clientHeight >= activeSlide.scrollHeight - 5;

        if (e.deltaY > 30 && atBottom) next();
        else if (e.deltaY < -30 && atTop) prev();

        setTimeout(() => { wheelCooldown = false; }, 800);
    }, { passive: true });

    // ─── TYPING EFFECT ───
    function startTypingEffect() {
        const fullText = 'Data Scientist & Strategic Analytics Expert';
        let i = 0;
        let isDone = false;

        function type() {
            if (i <= fullText.length && !isDone) {
                typingTitle.textContent = fullText.substring(0, i);
                i++;
                setTimeout(type, 80);
            } else {
                isDone = true;
                setTimeout(() => {
                    i = 0;
                    isDone = false;
                    type();
                }, 3000);
            }
        }

        type();
    }

    // ─── SKILL BAR ANIMATION ───
    function animateSkillBars() {
        const fills = slides[4].querySelectorAll('.fill');
        fills.forEach((fill) => {
            const target = fill.style.getPropertyValue('--w');
            fill.style.width = '0%';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    fill.style.width = target;
                });
            });
        });
    }

    // ─── INTERSECTION OBSERVER for stat counters ───
    // Animate stat values with counting effect when slide 1 is active
    let statAnimated = false;
    const originalGoTo = goTo;

    // Watch for slide changes to trigger stat animation
    const observer = new MutationObserver(() => {
        if (current === 1 && !statAnimated) {
            statAnimated = true;
            animateStats();
        }
    });

    slides.forEach(slide => {
        observer.observe(slide, { attributes: true, attributeFilter: ['class'] });
    });

    function animateStats() {
        const statValues = slides[1].querySelectorAll('.stat-value');
        statValues.forEach((el) => {
            const target = el.textContent;
            const num = parseInt(target);
            if (isNaN(num)) return;

            const suffix = target.replace(String(num), '');
            let count = 0;
            const step = Math.ceil(num / 30);

            function increment() {
                count += step;
                if (count >= num) {
                    el.textContent = target;
                    return;
                }
                el.textContent = count + suffix;
                requestAnimationFrame(increment);
            }
            increment();
        });
    }

})();
