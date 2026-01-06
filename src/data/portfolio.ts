
export const portfolioData = {
    personal: {
        name: "Lokesh P",
        title: "Sr. UI/UX Engineer",
        email: "Lokeshp3005@gmail.com",
        phone: "+1 562-270-2473",
        linkedin: "https://www.linkedin.com/in/lokesh-p-15a18a364",
        location: "US", // General location
        summary: "Senior UI/UX Engineer with 11+ years of experience delivering enterprise-scale web and mobile applications across healthcare, insurance, retail, and finance. Specializes in end-to-end UX lifecycle—from requirements and wireframes to interactive prototypes and design-to-code delivery—ensuring accessible, consistent, and high-performance user experiences.",
        highlights: [
            "End-to-end UX/UI: requirements, wireframes, prototypes, user flows, journey mapping",
            "Design-to-code execution with React / Next.js / TypeScript and component-driven architecture",
            "Design systems + reusable component libraries (consistency, maintainability, WCAG)",
            "Dashboards + data visualizations with real-time updates and modern web performance practices",
            "Strong collaboration with product, UX, architecture, and backend teams in Agile delivery"
        ]
    },
    skills: [
        {
            category: "UI/UX & Prototyping",
            items: ["Figma", "Adobe XD", "Wireframing", "User Flows", "Interactive Prototypes", "Mockups"]
        },
        {
            category: "Front-End Engineering",
            items: ["React.js (18+)", "Next.js (15)", "TypeScript", "React Native", "Angular (2+)", "Vue.js", "Redux", "JavaScript (ES6+)"]
        },
        {
            category: "UI Systems & Styling",
            items: ["TailwindCSS", "MUI", "Bootstrap", "SASS/SCSS", "CSS Grid", "Flexbox"]
        },
        {
            category: "Data Viz & Real-time",
            items: ["D3.js", "Chart.js", "Socket.IO", "Pub/Sub"]
        },
        {
            category: "Backend & Integration",
            items: ["Node.js", "REST APIs", "GraphQL", "Express.js", "Nest.js", "Spring Boot (Integration)", "Auth (JWT/Passport)"]
        },
        {
            category: "DevOps & Cloud",
            items: ["AWS (S3, Lambda)", "Azure DevOps", "Docker", "Kubernetes", "CI/CD", "Git"]
        }
    ],
    experience: [
        {
            company: "Mutual of Omaha",
            location: "Omaha, NE",
            role: "Sr. UI/UX Engineer",
            period: "Sep 2024 – Present",
            description: [
                "Led end-to-end UX/UI and front-end engineering for claims workflows, delivering responsive and accessible user experiences.",
                "Produced low- and high-fidelity wireframes and interactive prototypes in Figma to validate journeys before build.",
                "Built scalable front-end solutions using React 18, Next.js 15, TypeScript, TailwindCSS, MUI, and SASS/SCSS.",
                "Developed and maintained reusable component libraries and design systems aligned with WCAG accessibility standards.",
                "Integrated UI with REST APIs and GraphQL services across Node.js and Spring Boot backends.",
                "Delivered analytics dashboards and real-time visualization for KPIs and application monitoring."
            ]
        },
        {
            company: "Centene Corporation",
            location: "St. Louis, MO",
            role: "UI/UX Engineer",
            period: "Jun 2022 – Aug 2024",
            description: [
                "Led UI/UX design and front-end build for SPAs and mobile apps using React, Next.js, and TypeScript.",
                "Translated prototypes into pixel-perfect, reusable components with MUI, CSS Grid, and Flexbox.",
                "Built dashboards and visualizations with D3.js/Chart.js and real-time messaging patterns.",
                "Integrated UI with REST/GraphQL and Node.js + Spring Boot services; optimized SSR delivery.",
                "Strengthened quality with unit/integration testing and peer reviews; contributed to CI/CD pipelines."
            ]
        },
        {
            company: "Dollar General",
            location: "Goodlettsville, TN",
            role: "UI/UX Engineer",
            period: "Apr 2019 – May 2022",
            description: [
                "Owned UI/UX and front-end development for enterprise web/mobile apps using React, React Native, and TypeScript.",
                "Built and maintained reusable components and design systems for consistent branding.",
                "Integrated with REST APIs and Node/Express/Spring Boot services for dashboards and KPI monitoring.",
                "Improved performance using lazy loading, code splitting, and asset optimization.",
                "Conducted stakeholder design reviews and Figma walkthroughs to iterate quickly."
            ]
        },
        {
            company: "Ciena",
            location: "Hanover, MD",
            role: "UI/UX Engineer",
            period: "Jan 2017 – Mar 2019",
            description: [
                "Delivered responsive enterprise telecom experiences combining UX design and component-driven front-end.",
                "Built reusable UI components with Angular, Vue.js, and React.js; maintained design systems aligned to WCAG.",
                "Implemented Node.js-based APIs/microservices and integrated RabbitMQ messaging.",
                "Added secure auth patterns and performance improvements via caching and efficient querying."
            ]
        },
        {
            company: "NVIDIA",
            location: "Santa Clara, CA",
            role: "UI/UX Engineer",
            period: "Jan 2014 – Dec 2016",
            description: [
                "Designed wireframes/prototypes and implemented high-fidelity UI for enterprise web applications.",
                "Built modular UI using AngularJS, Vue.js, HTML5/CSS3, and modern JavaScript.",
                "Developed interactive dashboards for monitoring application performance and GPU metrics.",
                "Ensured mobile-first responsiveness, accessibility (WCAG), and RBAC-aligned patterns."
            ]
        }
    ],
    projects: [
        {
            title: "Claims Workflow Modernization",
            tags: ["UX Research", "Figma", "React", "Design System"],
            description: "End-to-end modernization of legacy claims processing systems into a unified, accessible web dashboard.",
            image: "/images/claims-dashboard.png"
        },
        {
            title: "Healthcare Member Portal",
            tags: ["Accessibility", "Next.js", "Data Viz", "Secure Auth"],
            description: "A patient-facing portal for viewing claims, coverage, and health records with strict HIPAA compliance.",
            image: "/images/healthcare-portal.png"
        },
        {
            title: "Retail Operations Dashboard",
            tags: ["Real-time", "Charts.js", "Performance", "Tablet"],
            description: "Real-time inventory and sales tracking dashboard for store managers with offline capabilities.",
            image: "/images/retail-dashboard.png"
        }
    ]
};
