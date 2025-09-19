import React, { useEffect, useRef, useState } from 'react';
import { technicalSkills, softSkills } from '../constants';

interface Skill {
    name: string;
    level: number;
}

const SkillBar: React.FC<{ skill: Skill }> = ({ skill }) => (
    <div className="mb-4">
        <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-brand-navy dark:text-gray-200">{skill.name}</span>
            <span className="text-sm font-medium text-brand-navy dark:text-gray-200">{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
            <div className="bg-brand-teal h-2.5 rounded-full" style={{ width: `${skill.level}%` }}></div>
        </div>
    </div>
);

const Skills: React.FC = () => {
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
            id="skills"
            ref={sectionRef}
            className={`py-20 bg-gray-50 dark:bg-gray-900 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-heading text-brand-navy dark:text-white">My Skills</h2>
                    <div className="mt-2 w-24 h-1 bg-brand-teal mx-auto"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-2xl font-semibold text-brand-navy dark:text-white mb-6 text-center md:text-left">Technical Skills</h3>
                        {technicalSkills.map(skill => <SkillBar key={skill.name} skill={skill} />)}
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold text-brand-navy dark:text-white mb-6 text-center md:text-left">Soft Skills</h3>
                        {softSkills.map(skill => <SkillBar key={skill.name} skill={skill} />)}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;