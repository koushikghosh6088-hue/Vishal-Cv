import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-navy text-gray-300 dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
                <p>&copy; {new Date().getFullYear()} Vishal Singh. All Rights Reserved.</p>
                <p className="text-sm text-gray-400 mt-2">Designed & Built to showcase professional skills.</p>
            </div>
        </footer>
    );
};

export default Footer;