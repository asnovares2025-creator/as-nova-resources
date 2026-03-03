document.addEventListener('DOMContentLoaded', () => {

    // ─────────────────────────────────────────────
    // 1. Initialize Lucide Icons
    // ─────────────────────────────────────────────
    lucide.createIcons();

    // ─────────────────────────────────────────────
    // 2. Language Toggle System (JS text-swap)
    // ─────────────────────────────────────────────
    const langBtn = document.getElementById('lang-toggle');
    let currentLang = 'en';

    function applyLang(lang) {
        // Swap text content for all bilingual elements
        document.querySelectorAll('[data-en]').forEach(el => {
            const target = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-zh');
            if (target) el.textContent = target;
        });
        // Swap placeholder text on inputs
        document.querySelectorAll('input[data-en], textarea[data-en]').forEach(el => {
            const target = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-zh');
            if (target) el.placeholder = target;
        });
        // Update button label
        langBtn.textContent = lang === 'en' ? 'CN | EN' : 'EN | 中文';
        // Re-init icons after text swap (icons use i tags that may get cleared)
        lucide.createIcons();
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'zh' : 'en';
            applyLang(currentLang);
        });
    }

    // Apply default language on load
    applyLang('en');

    // ─────────────────────────────────────────────
    // 3. Header Scroll Effect
    // ─────────────────────────────────────────────
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.height = '70px';
                header.style.background = 'rgba(255,255,255,0.97)';
                header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
            } else {
                header.style.height = '80px';
                header.style.background = 'rgba(255,255,255,0.85)';
                header.style.boxShadow = 'none';
            }
        });
    }

    // ─────────────────────────────────────────────
    // 4. Scroll Reveal Animations (with instant trigger fix)
    // ─────────────────────────────────────────────
    const revealEls = document.querySelectorAll('.reveal-up, .scroll-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // fire once
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -30px 0px'
    });

    revealEls.forEach(el => observer.observe(el));

    // Also trigger immediately for elements already in view on page load
    setTimeout(() => {
        revealEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);

    // ─────────────────────────────────────────────
    // 5. Active Nav Link on Scroll
    // ─────────────────────────────────────────────
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 160) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ─────────────────────────────────────────────
    // 6. Mobile Menu
    // ─────────────────────────────────────────────
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileOverlay = document.querySelector('.mobile-nav-overlay');

    if (mobileBtn && mobileOverlay) {
        mobileBtn.addEventListener('click', () => {
            const isOpen = mobileOverlay.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
                lucide.createIcons();
            }
        });

        mobileOverlay.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileOverlay.classList.remove('active');
                const icon = mobileBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    // ─────────────────────────────────────────────
    // 7. Contact Form Submission
    // ─────────────────────────────────────────────
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            if (!btn) return;
            const original = btn.textContent;
            btn.textContent = currentLang === 'en' ? 'Sending...' : '发送中...';
            btn.disabled = true;
            btn.style.opacity = '0.8';

            setTimeout(() => {
                btn.textContent = currentLang === 'en' ? '✓ Message Sent!' : '✓ 消息已发送!';
                btn.style.background = '#27ae60';
                btn.style.opacity = '1';
                contactForm.reset();
                setTimeout(() => {
                    btn.textContent = original;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3500);
            }, 1500);
        });
    }

    // ─────────────────────────────────────────────
    // 8. Smooth Back to Top
    // ─────────────────────────────────────────────
    const backBtn = document.querySelector('.back-to-top');
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
