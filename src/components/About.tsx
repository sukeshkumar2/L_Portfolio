import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";
import { CheckCircle2 } from "lucide-react";

export function About() {
    const { summary, highlights } = portfolioData.personal;

    return (
        <Section id="about" className="bg-gray-50/50">
            <div className="space-y-12">
                <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">About Me</h2>
                    <div className="h-1 w-20 bg-blue-600 rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-8">
                        <p className="text-lg text-gray-600 leading-relaxed">
                            {summary}
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-gray-900">Key Highlights</h3>
                            <ul className="grid gap-4">
                                {highlights.map((item, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircle2 className="mt-1 mr-3 h-5 w-5 text-blue-600 flex-shrink-0" />
                                        <span className="text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Optional: Add a profile image placeholder or abstract graphic here if desired. 
              For now keeping it text-focused for clean minimal look. */}
                    <div className="hidden md:block">
                        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
                            <div className="space-y-6">
                                <div>
                                    <div className="text-3xl font-bold text-blue-600">11+</div>
                                    <div className="text-sm text-gray-500">Years Experience</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-blue-600">5</div>
                                    <div className="text-sm text-gray-500">Enterprise Companies</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-blue-600">Expert</div>
                                    <div className="text-sm text-gray-500">React & UX Design</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
