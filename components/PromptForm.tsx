
import React, { useState } from 'react';
import { PROMPT_TEMPLATES } from '../constants';

interface PromptFormProps {
    isLoading: boolean;
    onSubmit: (userInput: string) => void;
    onClear: () => void;
    selectedTemplateKey: string;
    setSelectedTemplateKey: (key: string) => void;
    t: any;
}

export const PromptForm: React.FC<PromptFormProps> = ({ isLoading, onSubmit, onClear, selectedTemplateKey, setSelectedTemplateKey, t }) => {
    const [userInput, setUserInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(userInput);
    };
    
    const handleClearClick = () => {
        setUserInput('');
        onClear();
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-blue-900/50 rounded-xl p-6 shadow-2xl animate-slide-up">
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="md:col-span-3">
                        <label htmlFor="prompt-purpose" className="block text-sm font-medium text-gray-400 mb-2">
                           {t.promptForm.purposeLabel}
                        </label>
                        <select
                            id="prompt-purpose"
                            value={selectedTemplateKey}
                            onChange={(e) => setSelectedTemplateKey(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                        >
                            {Object.keys(PROMPT_TEMPLATES).map((key) => (
                                <option key={key} value={key}>{t.promptTemplates[key].name}</option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-500 mt-2">
                           {t.promptTemplates[selectedTemplateKey].description}
                        </p>
                    </div>
                </div>

                <div>
                    <label htmlFor="user-input" className="block text-sm font-medium text-gray-400 mb-2">
                        {t.promptForm.requestLabel}
                    </label>
                    <textarea
                        id="user-input"
                        rows={4}
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder={t.promptForm.placeholder}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                        disabled={isLoading}
                    />
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                    <button
                        type="submit"
                        disabled={isLoading || !userInput.trim()}
                        className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-brand-accent hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-brand-accent disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading ? t.promptForm.expandingButton : t.promptForm.expandButton}
                    </button>
                     <button
                        type="button"
                        onClick={handleClearClick}
                        disabled={isLoading}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-lg shadow-sm text-gray-300 bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-gray-500 disabled:opacity-50 transition-colors"
                    >
                        {t.promptForm.clearButton}
                    </button>
                </div>
            </form>
        </div>
    );
};
