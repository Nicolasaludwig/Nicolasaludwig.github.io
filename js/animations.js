export class PortfolioAnimations {
    // Roda uma vez após a renderização inicial (Header, Hero e Foto)
    static initStatic() {
        this.animateEntrance('.site-header, .hero-text > *, .hero-photo, .projects-section');
        this.addTiltEffect('.photo-container', 6);
        this.addMagneticEffect('.btn', 0.18);
        this.addRippleEffect('.btn');
        this.setupPromptInteraction();
        this.setupEmailCopy();
    }

    // Roda quando os projetos terminam de carregar do GitHub
    static initProjects() {
        this.animateEntrance('.project-card');
        this.addTiltEffect('.project-card', 4);
        this.addSpotlightEffect('.project-card');
        this.addRippleEffect('.project-card');
    }

    // Entrada suave em cascata (stagger)
    static animateEntrance(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add('anim-hidden');
            setTimeout(() => {
                el.classList.add('anim-visible');
            }, index * 70);
        });
    }

    // Inclinação 3D suave seguindo o mouse
    static addTiltEffect(selector, maxTilt = 5) {
        document.querySelectorAll(selector).forEach(item => {
            item.addEventListener('mousemove', (e) => {
                const rect = item.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -maxTilt;
                const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;

                item.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
            });

            item.addEventListener('mouseleave', () => {
                item.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
            });
        });
    }

    // Spotlight (luz radial seguindo o cursor dentro do card)
    static addSpotlightEffect(selector) {
        document.querySelectorAll(selector).forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            });
        });
    }

    // Efeito magnético sutil nos botões
    static addMagneticEffect(selector, strength = 0.2) {
        document.querySelectorAll(selector).forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const moveX = (e.clientX - rect.left - rect.width / 2) * strength;
                const moveY = (e.clientY - rect.top - rect.height / 2) * strength;
                btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0px, 0px)';
            });
        });
    }

    // Efeito Ripple ao clicar
    static addRippleEffect(selector) {
        document.querySelectorAll(selector).forEach(el => {
            el.addEventListener('click', (e) => {
                const rect = el.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const circle = document.createElement('span');

                circle.classList.add('ripple');
                circle.style.width = circle.style.height = `${size}px`;
                circle.style.left = `${e.clientX - rect.left - size / 2}px`;
                circle.style.top = `${e.clientY - rect.top - size / 2}px`;

                el.appendChild(circle);
                setTimeout(() => circle.remove(), 600);
            });
        });
    }

    // Clique em "Bora conversar?" destaca os botões de contato
    static setupPromptInteraction() {
        const prompt = document.querySelector('.photo-prompt');
        const socialLinks = document.querySelector('.social-links');
        if (!prompt || !socialLinks) return;

        prompt.addEventListener('click', () => {
            socialLinks.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const buttons = socialLinks.querySelectorAll('.btn');

            buttons.forEach((btn, i) => {
                setTimeout(() => {
                    btn.classList.remove('pulse-highlight');
                    void btn.offsetWidth; // Reinicia a animação
                    btn.classList.add('pulse-highlight');
                }, i * 120);
            });
        });
    }

    // Clique no botão de E-mail copia o endereço e mostra Toast
    static setupEmailCopy() {
        const emailBtn = document.querySelector('a[href^="mailto:"]');
        if (!emailBtn) return;

        emailBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const email = emailBtn.getAttribute('href').replace('mailto:', '');

            navigator.clipboard.writeText(email)
                .then(() => this.showToast(`E-mail copiado: ${email}`))
                .catch(() => {
                    window.location.href = `mailto:${email}`;
                });
        });
    }

    // Notificação flutuante (Toast)
    static showToast(message) {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.classList.add('show');

        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2600);
    }
}