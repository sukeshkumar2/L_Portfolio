import { clsx } from "clsx";
import { ReactNode } from "react";

interface SectionProps {
    id?: string;
    children: ReactNode;
    className?: string;
    containerClassName?: string;
}

export function Section({ id, children, className, containerClassName }: SectionProps) {
    return (
        <section id={id} className={clsx("py-16 md:py-24", className)}>
            <div className={clsx("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", containerClassName)}>
                {children}
            </div>
        </section>
    );
}
