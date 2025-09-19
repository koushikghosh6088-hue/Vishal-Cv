import React, { useEffect, useRef, useState } from 'react';
import { services } from '../constants';

const ServiceCard: React.FC<{ service: typeof services[0] }> = ({ service }) => (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="text-brand-teal text-5xl mb-4 mx-auto w-16 h-16 flex items-center justify-center bg-teal-100 dark:bg-gray-700 rounded-full">
            {/* Simple placeholder icons */}
            {service.icon === 'audit' && '🔍'}
            {service.icon === 'compliance' && '📄'}
            {service.icon === 'reporting' && '📊'}
        </div>
        <h3 className="text-xl font-bold text-brand-navy dark:text-white mb-2">{service.title}</h3>
        <p className="text-gray-600 dark:text-gray-300">{service.description}</p>
    </div>
);


const Services: React.FC = () => {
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
            id="services"
            ref={sectionRef}
            className={`py-20 bg-gray-50 dark:bg-gray-900 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-heading text-brand-navy dark:text-white">My Services</h2>
                    <div className="mt-2 w-24 h-1 bg-brand-teal mx-auto"></div>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        Offering specialized services to ensure financial accuracy and regulatory compliance.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
