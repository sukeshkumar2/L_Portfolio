import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";

export function Skills() {
    const { skills } = portfolioData;

    return (
        <Section id="skills">
            <div className="space-y-12">
                <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Skills & Expertise</h2>
                    <div className="h-1 w-20 bg-blue-600 rounded-full" />
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {skills.map((category) => (
                        <div
                            key={category.category}
                            className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="inline-flex items-center px-2.5 py-0.5 text-sm font-medium text-gray-700 bg-gray-50 rounded hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
