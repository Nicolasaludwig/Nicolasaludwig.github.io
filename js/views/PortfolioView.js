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
                    <div class="photo-prompt">
                        ${hero.photoPrompt}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 5v14M19 12l-7 7-7-7"/>
                        </svg>
                    </div>
                </div>
            </section>
        `;
    }

    renderProjects(projectsSection) {
        const cardsHTML = projectsSection.items.length
            ? `<div class="projects-grid">
                ${projectsSection.items.map(project => `
                    <a href="${project.url}" target="_blank" rel="noopener" class="project-card">
                        <div class="project-card-header">
                            <h3>${project.name}</h3>
                        </div>
                        <p class="project-desc">${project.description}</p>
                    </a>
                `).join('')}
               </div>`
            : `<p class="projects-empty">Nenhum projeto encontrado.</p>`;

        return `
            <section class="projects-section">
                <div class="section-heading">
                    <h2>${projectsSection.title}</h2>
                    <span class="status-badge">${projectsSection.status}</span>
                </div>
                ${cardsHTML}
            </section>
        `;
    }

    render(data) {
        this.root.innerHTML = `
            ${this.renderHeader(data.header)}
            ${this.renderHero(data.hero)}
            ${this.renderProjects(data.projectsSection)}
        `;
    }
}