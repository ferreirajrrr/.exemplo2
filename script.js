document.addEventListener('DOMContentLoaded', () => {
    
    // Efeito no Menu ao rolar a tela
    const header = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Animação de Revelação de Elementos (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    };

    const revealOptions = {
        threshold: 0.15, // Ativa quando 15% do elemento estiver visível
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Animação de Contagem dos Números
    const counters = document.querySelectorAll('.trust-number');
    let hasCounted = false;

    const runCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // Tempo total da animação em ms
            const increment = target / (duration / 16); // 16ms é aprox 1 frame em 60fps
            
            let currentCount = 0;

            const updateCounter = () => {
                currentCount += increment;
                
                if (currentCount < target) {
                    counter.innerText = Math.ceil(currentCount);
                    requestAnimationFrame(updateCounter);
                } else {
                    // Finaliza com a formatação correta (Adiciona + ou %)
                    if (counter.classList.contains('plus')) {
                        counter.innerText = '+' + target;
                    } else if (counter.classList.contains('percent')) {
                        counter.innerText = target + '%';
                    } else {
                        counter.innerText = target;
                    }
                }
            };
            
            updateCounter();
        });
    };

    // Observador exclusivo para a seção de contadores
    const trustSection = document.querySelector('.trust-bar');
    if (trustSection) {
        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                runCounters();
                hasCounted = true;
            }
        }, { threshold: 0.5 });

        counterObserver.observe(trustSection);
    }

    // Lógica do formulário de captação
    const leadForm = document.getElementById('leadForm');
    const successMessage = document.getElementById('successMessage');

    if (leadForm) {
        leadForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            successMessage.classList.remove('hidden');
            leadForm.reset();

            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 6000);
        });
    }

});