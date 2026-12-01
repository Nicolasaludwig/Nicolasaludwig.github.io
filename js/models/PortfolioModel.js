export class PortfolioModel {
    constructor() {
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
                resumeUrl: "https://drive.google.com/file/d/18zvf2cSTsJyb_KJgo6caxqnkSBlXhxOQ/view?usp=sharing",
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
                status: "EM ANDAMENTO",
                items: [] // Adicione objetos { title, description, url } quando tiver projetos
            }
        };
    }

    getData() {
        return this.data;
    }

    addProject(project) {
        this.data.projectsSection.items.push(project);
    }
}