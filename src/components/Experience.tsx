import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export function Experience() {
    const { experience } = portfolioData;

    return (
        <Section id="experience" className="bg-gray-50/50">
            <div className="space-y-12">
                <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Experience</h2>
                    <div className="h-1 w-20 bg-blue-600 rounded-full" />
                </div>

                <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                    {experience.map((role, index) => (
                        <div
                            key={`${role.company}-${index}`}
                            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                        >
                            {/* Dot */}
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-gray-100 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                <Briefcase className="w-5 h-5 text-blue-600" />
                            </div>

                            {/* Card */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-gray-900 text-lg">{role.role}</h3>
                                        <div className="text-blue-600 font-medium">{role.company}</div>
                                    </div>
                                    <div className="text-sm text-gray-500 mt-2 sm:mt-0 flex flex-col sm:items-end gap-1">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="w-4 h-4" />
                                            {role.period}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="w-4 h-4" />
                                            {role.location}
                                        </div>
                                    </div>
                                </div>

                                <ul className="space-y-2 list-disc list-outside ml-4 text-gray-600 text-sm leading-relaxed marker:text-gray-300">
                                    {role.description.map((point, idx) => (
                                        <li key={idx}>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
