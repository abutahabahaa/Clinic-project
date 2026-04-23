document.addEventListener('DOMContentLoaded', () => {

    // ============================================================
    // 1. إضافة عناصر الـ Hamburger Menu تلقائياً في كل صفحة
    // ============================================================
    const sidebar = document.querySelector('.sidebar');
    const body    = document.body;

    if (sidebar) {
        // زر الهامبرغر
        const btn = document.createElement('button');
        btn.className   = 'hamburger-btn';
        btn.setAttribute('aria-label', 'فتح القائمة');
        btn.innerHTML   = '<span></span><span></span><span></span>';
        body.appendChild(btn);

        // الـ Overlay
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        body.appendChild(overlay);

        // فتح / إغلاق القائمة
        function openMenu() {
            sidebar.classList.add('open');
            overlay.style.display = 'block';
            btn.classList.add('open');
            setTimeout(() => overlay.classList.add('visible'), 10);
            body.style.overflow = 'hidden';
        }

        function closeMenu() {
            sidebar.classList.remove('open');
            btn.classList.remove('open');
            overlay.classList.remove('visible');
            body.style.overflow = '';
            setTimeout(() => { overlay.style.display = 'none'; }, 300);
        }

        btn.addEventListener('click', () => {
            sidebar.classList.contains('open') ? closeMenu() : openMenu();
        });

        overlay.addEventListener('click', closeMenu);

        // إغلاق عند الضغط على رابط
        sidebar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 600) closeMenu();
            });
        });

        // إغلاق عند تكبير الشاشة
        window.addEventListener('resize', () => {
            if (window.innerWidth > 600) closeMenu();
        });
    }

    // ============================================================
    // 2. Scroll Reveal — ظهور الكروت عند التمرير
    // ============================================================
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                entry.target.style.opacity = '1';
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(
        '.step-card, .feature-card, .service-card, .pricing-card, .knowledge-card, .solution-card'
    ).forEach(card => {
        card.style.opacity = '0';
        scrollObserver.observe(card);
    });

    // ============================================================
    // 3. عداد الأرقام في الإحصائيات
    // ============================================================
    document.querySelectorAll('.stat-number, .stat-box h2').forEach(stat => {
        const originalText = stat.innerText.trim();
        const target = parseInt(originalText.replace(/\D/g, ''));
        if (!target) return;

        const hasPlus    = originalText.includes('+');
        const hasK       = originalText.includes('K');
        const hasM       = originalText.includes('M');
        const hasPercent = originalText.includes('%');
        let   count      = 0;
        const speed      = target / 80;
        let   started    = false;

        const updateCount = () => {
            if (count < target) {
                count += speed;
                const display = Math.ceil(count);
                if      (hasM)       stat.innerText = '+' + display + 'M';
                else if (hasK)       stat.innerText = '+' + display + 'K';
                else if (hasPercent) stat.innerText = display + '%';
                else if (hasPlus)    stat.innerText = '+' + display;
                else                 stat.innerText = display;
                setTimeout(updateCount, 10);
            } else {
                stat.innerText = originalText;
            }
        };

        const statObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !started) {
                started = true;
                updateCount();
                statObserver.disconnect();
            }
        });
        statObserver.observe(stat);
    });

    // ============================================================
    // 4. تأثير Hover المغناطيسي للأزرار
    // ============================================================
    document.querySelectorAll('.btn-glow').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            btn.style.setProperty('--x', (e.clientX - rect.left) + 'px');
            btn.style.setProperty('--y', (e.clientY - rect.top)  + 'px');
        });
    });

    // ============================================================
    // 5. التنقل السلس (Smooth Scroll)
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ============================================================
    // 6. FAQ toggle
    // ============================================================
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const parent = q.parentElement;
            document.querySelectorAll('.faq-item').forEach(el => {
                if (el !== parent) el.classList.remove('active');
            });
            parent.classList.toggle('active');
        });
    });

});
