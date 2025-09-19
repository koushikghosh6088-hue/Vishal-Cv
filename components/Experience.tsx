import React, { useEffect, useRef, useState } from 'react';
import { experience } from '../constants';

const ExperienceCard: React.FC<{ item: typeof experience[0]; isLeft: boolean }> = ({ item, isLeft }) => (
    <div className={`mb-8 flex justify-between items-center w-full ${isLeft ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
        <div className="order-1 w-5/12"></div>
        <div className="z-20 flex items-center order-1 bg-brand-teal shadow-xl w-8 h-8 rounded-full">
            <h1 className="mx-auto font-semibold text-lg text-white"></h1>
        </div>
        <div className="order-1 bg-white dark:bg-gray-800 rounded-lg shadow-xl w-5/12 px-6 py-4">
            <h3 className="mb-2 font-bold text-brand-navy dark:text-white text-xl">{item.role}</h3>
            <p className="text-sm font-medium leading-snug tracking-wide text-gray-600 dark:text-gray-400">{item.company} | {item.period}</p>
            <p className="text-md mt-3 text-gray-700 dark:text-gray-300">{item.description}</p>
        </div>
    </div>
);


const Experience: React.FC = () => {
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
            id="experience"
            ref={sectionRef}
            className={`py-20 bg-white dark:bg-gray-800 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-heading text-brand-navy dark:text-white">Experience</h2>
                    <div className="mt-2 w-24 h-1 bg-brand-teal mx-auto"></div>
                </div>
                <div className="relative wrap overflow-hidden p-10 h-full">
                    <div className="border-2-2 absolute border-opacity-20 border-gray-700 dark:border-gray-300 h-full border" style={{ left: '50%' }}></div>
                    {experience.map((item, index) => (
                        <ExperienceCard key={index} item={item} isLeft={index % 2 !== 0} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
