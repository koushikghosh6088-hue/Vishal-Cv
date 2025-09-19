import React, { useEffect, useRef, useState } from 'react';

const About: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className={`py-20 bg-white dark:bg-gray-800 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold font-heading text-brand-navy dark:text-white">About Me</h2>
                    <div className="mt-2 w-24 h-1 bg-brand-teal mx-auto"></div>
                    <p className="mt-8 text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-open-sans">
                        I am a Company Secretary finalist with practical experience as an Audit Associate. I’ve conducted stock and damage audits, prepared Excel-based audit reports, and supported ITR and e-form filing for clients. I’m seeking hands-on training and roles in corporate law, compliance and audit functions to apply my skills and contribute to organizational growth.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;