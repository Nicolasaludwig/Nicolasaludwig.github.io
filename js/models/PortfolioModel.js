export class PortfolioModel {
    constructor() {
        // usuário do GitHub
        this.githubUsername = "nicolasaludwig";

        // nome dos repositórios que deseja exibir
        this.allowedRepos = ["Kinetic"];

        this.data = {
            header: {
                logoSrc: "images/Sem título-3.png",
                logoAlt: "Nicolas Arqueros Ludwig",
                siteUrl: "https://naludwig.carrd.co/",
                siteLabel: "naludwig.carrd.io"
            },
            hero: {
                badge: "ESTUDANTE • DESIGNER • CRIATIVO",
                titlePrefix: "A vida é desejo,",
                titleHighlight: "não significado",
                description: "Sou estudante de Informática e apaixonado por tecnologia, design e comunicação digital. Aqui você encontra um pouco do meu trabalho, projetos e o que me move.",
                resumeUrl: "https://drive.google.com/file/d/1gBXOyzhrKGWGP5fv_DdJNy7hji4xVHjd/view?usp=drivesdk",
                resumeLabel: "meu currículo",
                socialLinks: [
                    { label: "carrd", url: "https://naludwig.carrd.io", external: true },
                    { label: "E-mail", url: "mailto:pronicolasarqueros@gmail.com", external: false },
                    { label: "linkedin", url: "https://linkedin.com/in/naludwig-rs", external: true }
                ],
                photoSrc: "images/image.png",
                photoAlt: "Nicolas Arqueros Ludwig",
                photoPrompt: "Bora conversar?"
            },
            projectsSection: {
                title: "Projetos",
                status: "CARREGANDO...",
                items: []
            }
        };
    }

    getData() {
        return this.data;
    }

    async fetchGithubProjects() {
        try {
            const response = await fetch(
                `https://api.github.com/users/${this.githubUsername}/repos?per_page=100`
            );

            if (!response.ok) throw new Error("Erro ao buscar repositórios no GitHub");

            const repos = await response.json();
            const allowedLower = this.allowedRepos.map(name => name.toLowerCase());

            this.data.projectsSection.items = repos
                .filter(repo => allowedLower.includes(repo.name.toLowerCase()))
                .map(repo => ({
                    name: repo.name,
                    description: repo.description || "Sem descrição informada no GitHub.",
                    language: repo.language || "Código",
                    url: repo.html_url
                }));

            const count = this.data.projectsSection.items.length;
            this.data.projectsSection.status = count === 1 ? "1 PROJETO" : `${count} PROJETOS`;
        } catch (error) {
            console.error(error);
            this.data.projectsSection.status = "INDISPONÍVEL";
        }
    }
}
