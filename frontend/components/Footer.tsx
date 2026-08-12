

import React from 'react';
import TeseIcon from './icons/TeseIcon';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-16">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <div className="mb-4 md:mb-0">
                        <div className="flex justify-center md:justify-start items-center gap-2">
                             <TeseIcon className="w-8 h-8" />
                            <p className="font-bold text-lg dark:text-white">თესე</p>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">© 2025. ყველა უფლება დაცულია.</p>
                    </div>
                    <div className="footer-links flex flex-col sm:flex-row items-center sm:items-start gap-8 sm:gap-12 md:gap-16 text-sm text-gray-600 dark:text-gray-300 flex-wrap justify-center sm:justify-start">
                        <div className="flex flex-col items-center sm:items-start min-w-[150px] space-y-2">
                            <span className="font-semibold text-gray-900 dark:text-white mb-1">კონტაქტი</span>
                            <a href="mailto:contact@tese.ge" className="hover:text-[#3BAE4A] dark:hover:text-[#65c372] transition-colors py-1">contact@tese.ge</a>
                            <a href="#" className="hover:text-[#3BAE4A] dark:hover:text-[#65c372] transition-colors py-1">Facebook გვერდი</a>
                        </div>
                        <div className="flex flex-col items-center sm:items-start min-w-[150px] space-y-2">
                             <span className="font-semibold text-gray-900 dark:text-white mb-1">სამართლებრივი</span>
                            <a href="#" className="hover:text-[#3BAE4A] dark:hover:text-[#65c372] transition-colors py-1">დისქლეიმერი</a>
                            <a href="#" className="hover:text-[#3BAE4A] dark:hover:text-[#65c372] transition-colors py-1 text-center sm:text-left">კონფიდენციალურობის პოლიტიკა</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;