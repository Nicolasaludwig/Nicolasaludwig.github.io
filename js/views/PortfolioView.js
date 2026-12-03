export class PortfolioView {
    constructor(rootSelector) {
        this.root = document.querySelector(rootSelector);
    }

    renderHeader(header) {
        return `
            <header class="site-header">
                <div class="logo-area">
                    <img src="${header.logoSrc}" alt="${header.logoAlt}" class="logo-image">
                </div>
                <a href="${header.siteUrl}" target="_blank" rel="noopener" class="site-url">${header.siteLabel}</a>
            </header>
        `;
    }

    renderHero(hero) {
        const socialLinksHTML = hero.socialLinks
            .map(link => {
                const attrs = link.external ? 'target="_blank" rel="noopener"' : '';
                return `<a href="${link.url}" class="btn btn-outline" ${attrs}>${link.label}</a>`;
            })
            .join('');

        return `
            <section class="hero-section">
                <div class="hero-text">
                    <span class="badge">${hero.badge}</span>
                    <h1 class="hero-title">
                        ${hero.titlePrefix} <span>${hero.titleHighlight}</span>
                    </h1>
                    <p class="hero-desc">${hero.description}</p>
                    <div class="cta-group">
                        <a href="${hero.resumeUrl}" class="btn btn-primary" target="_blank" rel="noopener">
                            ${hero.resumeLabel}
                        </a>
                        <div class="social-links">${socialLinksHTML}</div>
                    </div>
                </div>

                <div class="hero-photo">
                    <div class="photo-container">
                        <img src="${hero.photoSrc}" alt="${hero.photoAlt}">
                    </div>
                    <div class="photo-prompt" title="Ir para contatos">
                        ${hero.photoPrompt}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 5v14M19 12l-7 7-7-7"/>
                        </svg>
                    </div>
                </div>
            </section>
        `;
    }

    renderSkeletons(count) {
        return `
            <div class="projects-grid">
                ${Array.from({ length: count }).map(() => `
                    <div class="skeleton-card" aria-hidden="true">
                        <div class="skeleton-header">
                            <div class="skeleton-line skeleton-title"></div>
                            <div class="skeleton-line skeleton-badge"></div>
                        </div>
                        <div class="skeleton-line skeleton-text"></div>
                        <div class="skeleton-line skeleton-text short"></div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderProjectsContent(projectsSection) {
        let bodyHTML = '';

        if (projectsSection.isLoading) {
            bodyHTML = this.renderSkeletons(projectsSection.skeletonCount);
        } else if (projectsSection.items.length) {
            bodyHTML = `
                <div class="projects-grid">
                    ${projectsSection.items.map(project => `
                        <a href="${project.url}" target="_blank" rel="noopener" class="project-card">
                            <div class="project-card-header">
                                <h3>${project.name}</h3>
                                
                            </div>
                            <p class="project-desc">${project.description}</p>
                        </a>
                    `).join('')}
                </div>
            `;
        } else {
            bodyHTML = `<p class="projects-empty">Nenhum projeto encontrado.</p>`;
        }

        return `
            <div class="section-heading">
                <h2>${projectsSection.title}</h2>
                <span class="status-badge">${projectsSection.status}</span>
            </div>
            ${bodyHTML}
        `;
    }

    render(data) {
        this.root.innerHTML = `
            ${this.renderHeader(data.header)}
            ${this.renderHero(data.hero)}
            <section id="projects-section" class="projects-section">
                ${this.renderProjectsContent(data.projectsSection)}
            </section>
        `;
    }

    // Atualiza somente a seção de projetos sem recarregar o resto da página
    updateProjects(projectsSection) {
        const section = document.querySelector('#projects-section');
        if (section) {
            section.innerHTML = this.renderProjectsContent(projectsSection);
        }
    }
}