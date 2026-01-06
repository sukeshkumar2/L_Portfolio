import { ArrowRight, Mail, Linkedin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";

export function Hero() {
    const { title, summary, email, linkedin } = portfolioData.personal;

    const techStack = [
        "React",
        "Next.js",
        "TypeScript",
        "Figma",
        "Design Systems",
        "Accessibility",
        "TailwindCSS"
    ];

    return (
        <Section className="pt-32 pb-16 md:pt-48 md:pb-32 flex flex-col justify-center min-h-[90vh]">
            <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="space-y-4">
                    <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm md:text-base">
                        {title}
                    </h2>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1]">
                        Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">UX Design</span> and modern{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Front-End Engineering</span>.
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-2xl leading-relaxed">
                        11+ years delivering enterprise web and mobile experiences across healthcare, insurance, retail, and finance.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                    <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center px-6 py-3.5 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25"
                    >
                        <Mail className="mr-2 h-5 w-5" />
                        Email Me
                    </a>
                    <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3.5 text-base font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all"
                    >
                        <Linkedin className="mr-2 h-5 w-5" />
                        LinkedIn
                    </a>
                </div>

                <div className="pt-12">
                    <p className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">
                        Tech Stack & Core Competencies
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {techStack.map((tech) => (
                            <span
                                key={tech}
                                className="inline-flex items-center px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 rounded-full border border-gray-200"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
