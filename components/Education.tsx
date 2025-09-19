import React, { useEffect, useRef, useState } from 'react';
import { education } from '../constants';

const EducationCard: React.FC<{ item: typeof education[0] }> = ({ item }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-brand-navy dark:text-white">{item.degree}</h3>
        <p className="text-md text-gray-600 dark:text-gray-400 mt-1">{item.institution}</p>
        <p className="text-sm text-brand-teal font-semibold mt-2">{item.year}</p>
    </div>
);

const Education: React.FC = () => {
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
            id="education"
            ref={sectionRef}
            className={`py-20 bg-white dark:bg-gray-800 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-heading text-brand-navy dark:text-white">Education</h2>
                    <div className="mt-2 w-24 h-1 bg-brand-teal mx-auto"></div>
                </div>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {education.map((item, index) => (
                        <EducationCard key={index} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
