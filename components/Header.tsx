
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface HeaderProps {
    language: 'ko' | 'en';
    setLanguage: (lang: 'ko' | 'en') => void;
    t: any;
}


export const Header: React.FC<HeaderProps> = ({ language, setLanguage, t }) => {
    return (
        <header className="text-center py-4 animate-fade-in">
            <div className="flex items-center justify-center gap-4">
                <SparklesIcon className="w-10 h-10 text-brand-secondary" />
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-600 text-transparent bg-clip-text">
                    {t.headerTitle}
                </h1>
            </div>
             <div className="absolute top-4 right-0 flex gap-2">
                <button
                    onClick={() => setLanguage('ko')}
                    className={`px-3 py-1 text-sm rounded-md transition ${language === 'ko' ? 'bg-brand-accent text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                >
                    한국어
                </button>
                <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 text-sm rounded-md transition ${language === 'en' ? 'bg-brand-accent text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                >
                    English
                </button>
            </div>
        </header>
    );
};
