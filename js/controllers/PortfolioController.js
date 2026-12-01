export class PortfolioController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    async init() {
        this.view.render(this.model.getData());

        await this.model.fetchGithubProjects();
        this.view.render(this.model.getData());
    }
}