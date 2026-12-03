import { PortfolioAnimations } from '../animations.js';

export class PortfolioController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    async init() {
        // 1. Renderiza a página já com o Ghost Loading nos projetos
        this.view.render(this.model.getData());
        PortfolioAnimations.initStatic();

        // 2. Busca no GitHub e substitui apenas a seção de projetos
        await this.model.fetchGithubProjects();
        this.view.updateProjects(this.model.getData().projectsSection);
        PortfolioAnimations.initProjects();
    }
}