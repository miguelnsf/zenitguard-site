// ============================================
// ZenitGuard - Site Oficial
// JavaScript para interatividade
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Smooth scroll para links de navegação
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ========================================
    // Animação de entrada dos cards
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s, transform 0.6s';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar cards de funcionalidades
    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observar stats
    document.querySelectorAll('.stat-box').forEach(box => {
        observer.observe(box);
    });
    
    // ========================================
    // Animação dos números das estatísticas
    // ========================================
    function animateNumber(element, target, duration = 1000) {
        const isPercent = target.includes('%');
        const targetNum = parseInt(target);
        const startNum = 0;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startNum + (targetNum - startNum) * easeOut);
            
            element.textContent = current + (isPercent ? '%' : '');
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
    
    // Observar quando os números entrarem na tela
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numberElement = entry.target.querySelector('.stat-number');
                const originalText = numberElement.textContent;
                
                // Animar apenas se for número
                if (originalText.match(/\d+/)) {
                    animateNumber(numberElement, originalText);
                }
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-box').forEach(box => {
        statsObserver.observe(box);
    });
    
    // ========================================
    // Tracking de cliques em botões
    // ========================================
    document.querySelectorAll('.btn-primary, .btn-play, .btn-download').forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            console.log('Botão clicado:', buttonText);
            
            // Aqui você pode adicionar analytics (Google Analytics, etc)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    'event_category': 'Button',
                    'event_label': buttonText
                });
            }
        });
    });
    
    // ========================================
    // Scroll header - adiciona sombra ao rolar
    // ========================================
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }
        
        lastScroll = currentScroll;
    });
    
    // ========================================
    // Adiciona feedback visual ao hover nos cards
    // ========================================
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    console.log('✅ ZenitGuard site carregado com sucesso!');
});
