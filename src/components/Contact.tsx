import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";
import { Mail, Linkedin } from "lucide-react";

export function Contact() {
    const { email, linkedin } = portfolioData.personal;

    return (
        <footer className="bg-white border-t border-gray-100">
            <Section id="contact" className="pb-8">
                <div className="max-w-4xl mx-auto text-center space-y-8 mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        Let’s build intuitive, <br className="hidden md:block" /> scalable experiences.
                    </h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            href={`mailto:${email}`}
                            className="inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25"
                        >
                            <Mail className="mr-2 h-5 w-5" />
                            Email Me
                        </a>
                        <a
                            href={linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-8 py-4 text-lg font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 hover:border-gray-300 transition-all"
                        >
                            <Linkedin className="mr-2 h-5 w-5" />
                            LinkedIn
                        </a>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Lokesh P — Sr. UI/UX Engineer</p>
                    <p className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Open to new opportunities
                    </p>
                </div>
            </Section>
        </footer>
    );
}
