document.addEventListener('DOMContentLoaded', () => {

    // 1. تأثير ظهور العناصر عند التمرير (Scroll Reveal)
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                entry.target.style.opacity = "1";
            }
        });
    }, { threshold: 0.1 });

    const cards = document.querySelectorAll('.step-card, .feature-card, .service-card, .pricing-card, .knowledge-card');
    cards.forEach(card => {
        card.style.opacity = "0";
        scrollObserver.observe(card);
    });

    //  تحريك الأرقام في الإحصائيات
    const stats = document.querySelectorAll('.stat-number, .stat-box h2');
    stats.forEach(stat => {
        const originalText = stat.innerText;
        const target = parseInt(originalText.replace(/\D/g, ''));
        if (!target) return;

        const speed = target / 100;
        const hasPlus = originalText.includes('+');
        const hasK = originalText.includes('K');
        const hasM = originalText.includes('M');
        const hasPercent = originalText.includes('%');
        let count = 0;

        const updateCount = () => {
            if (count < target) {
                count += speed;
                let display = Math.ceil(count);
                if (hasM) stat.innerText = '+' + display + 'M';
                else if (hasK) stat.innerText = '+' + display + 'K';
                else if (hasPercent) stat.innerText = display + '%';
                else if (hasPlus) stat.innerText = '+' + display;
                else stat.innerText = display;
                setTimeout(updateCount, 10);
            } else {
                stat.innerText = originalText;
            }
        };

        const statObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                statObserver.disconnect();
            }
        });
        statObserver.observe(stat);
    });

    //  تأثير Hover المغناطيسي للأزرار
    document.querySelectorAll('.btn-glow').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            btn.style.setProperty('--x', (e.clientX - rect.left) + 'px');
            btn.style.setProperty('--y', (e.clientY - rect.top) + 'px');
        });
    });

    
    //  FAQ toggle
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
