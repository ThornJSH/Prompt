
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptForm } from './components/PromptForm';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { expandPrompt } from './services/geminiService';
import { ExpandedPrompt } from './types';
import { PROMPT_TEMPLATES } from './constants';
import { translations } from './translations';

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<ExpandedPrompt | null>(null);
    const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>('general');
    const [language, setLanguage] = useState<'ko' | 'en'>('ko');

    const t = translations[language];

    const handlePromptSubmit = useCallback(async (userInput: string) => {
        if (!userInput.trim()) {
            setError("INPUT_EMPTY");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);

        const selectedTemplate = PROMPT_TEMPLATES[selectedTemplateKey];

        try {
            const expandedPrompt = await expandPrompt(userInput, selectedTemplate, language);
            setResult(expandedPrompt);
        } catch (err) {
            console.error("Error expanding prompt:", err);
            setError("EXPAND_FAILED");
        } finally {
            setIsLoading(false);
        }
    }, [selectedTemplateKey, language]);

    const handleClear = () => {
        setResult(null);
        setError(null);
    };

    return (
        <div className="min-h-screen bg-gray-900 font-sans text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-4xl mx-auto relative">
                <Header language={language} setLanguage={setLanguage} t={t} />
                <main className="mt-8">
                    <p className="text-center text-lg text-gray-400 mb-6 animate-fade-in">
                        {t.appDescription}
                    </p>
                    <PromptForm
                        isLoading={isLoading}
                        onSubmit={handlePromptSubmit}
                        onClear={handleClear}
                        selectedTemplateKey={selectedTemplateKey}
                        setSelectedTemplateKey={setSelectedTemplateKey}
                        t={t}
                    />

                    {isLoading && <Loader t={t} />}
                    {error && (
                        <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center animate-fade-in">
                            {error === 'INPUT_EMPTY' && t.errorInputEmpty}
                            {error === 'EXPAND_FAILED' && t.errorGeneric}
                        </div>
                    )}
                    {result && !isLoading && (
                         <ResultDisplay result={result} t={t} />
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;