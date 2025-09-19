import React from 'react';

const Hero: React.FC = () => {
    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
        e.preventDefault();
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 overflow-hidden pt-24 pb-12 md:pt-0 md:pb-0">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-brand-navy dark:text-white font-heading leading-tight">
                            Hi, I'm <span className="text-brand-teal">Vishal Singh</span>
                        </h1>
                        <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 font-open-sans">
                            Company Secretary Finalist & Audit Professional
                        </p>
                        <p className="mt-2 text-md md:text-lg text-gray-500 dark:text-gray-400 font-open-sans">
                            Specializing in audit, assurance, and corporate compliance.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                            <a
                                href="https://drive.google.com/file/d/1xWgN9GzRdW6yisbblTqTj-iMwUv_ju-W/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-brand-teal text-white font-bold py-3 px-8 rounded-md hover:bg-teal-400 transition-transform transform hover:scale-105 shadow-lg text-center"
                            >
                                Download CV
                            </a>
                            <a
                                href="#contact"
                                onClick={(e) => handleScrollTo(e, '#contact')}
                                className="bg-transparent border-2 border-brand-navy dark:border-white text-brand-navy dark:text-white font-bold py-3 px-8 rounded-md hover:bg-brand-navy dark:hover:bg-white hover:text-white dark:hover:text-brand-navy transition-colors text-center"
                            >
                                Contact Me
                            </a>
                        </div>
                    </div>
                    <div className="flex justify-center items-center">
                       <div className="relative w-80 h-80 md:w-96 md:h-96 animate-[float_6s_ease-in-out_infinite]">
                            <img 
                                src="profile-image.jpg"
                                alt="Vishal Singh"
                                className="rounded-full object-cover w-full h-full shadow-2xl transition-transform duration-300 transform hover:scale-105 border-4 border-brand-teal/50"
                            />
                       </div>
                    </div>
                </div>
            </div>
            {/* FIX: Removed the 'jsx' attribute from the style tag. This attribute is not supported in this React project's configuration and was causing a TypeScript error. */}
            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                    100% { transform: translateY(0px); }
                }
            `}</style>
        </section>
    );
};

export default Hero;
