import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Projects() {
    const { projects } = portfolioData;

    return (
        <Section id="projects">
            <div className="space-y-12">
                <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Selected Work</h2>
                    <div className="h-1 w-20 bg-blue-600 rounded-full" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full"
                        >
                            <div className="relative h-48 bg-gray-100 overflow-hidden">
                                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors duration-300 z-10" />
                                <Image
                                    src={project.image || ""}
                                    alt={project.title}
                                    fill
                                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <div className="space-y-3 flex-grow">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.slice(0, 3).map(tag => (
                                            <span key={tag} className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                                    <button className="text-sm font-semibold text-gray-900 flex items-center gap-2 group-hover:text-blue-600 transition-colors">
                                        View Case Study
                                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </button>
                                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Available on Request</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
