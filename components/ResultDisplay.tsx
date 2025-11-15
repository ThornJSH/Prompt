
import React, { useState, useCallback } from 'react';
import { ExpandedPrompt } from '../types';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';

interface ResultDisplayProps {
    result: ExpandedPrompt;
    t: any;
}

const ResultSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700/50">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-2">{title}</h3>
        <div className="text-gray-300 prose prose-invert prose-sm max-w-none">{children}</div>
    </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, t }) => {
    const [isCopied, setIsCopied] = useState(false);

    const formatResultForCopy = (prompt: ExpandedPrompt): string => {
        return `
### ${t.resultSections.role}
${prompt.role}

### ${t.resultSections.objective}
${prompt.objective}

### ${t.resultSections.context}
${prompt.context}

### ${t.resultSections.instructions}
${prompt.instructions.map((item, index) => `${index + 1}. ${item}`).join('\n')}

### ${t.resultSections.output_format}
${prompt.output_format}

### ${t.resultSections.constraints}
${prompt.constraints.map(item => `- ${item}`).join('\n')}

### ${t.resultSections.evaluation_criteria}
${prompt.evaluation_criteria.map(item => `- ${item}`).join('\n')}
        `.trim();
    };

    const handleCopy = useCallback(() => {
        const textToCopy = formatResultForCopy(result);
        navigator.clipboard.writeText(textToCopy).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        });
    }, [result, t]);

    return (
        <div className="mt-8 bg-gray-800 border border-blue-900/50 rounded-xl shadow-2xl animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="p-4 sm:p-6 flex justify-between items-center border-b border-blue-900/50">
                <h2 className="text-xl font-bold text-gray-100">{t.resultDisplay.title}</h2>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-brand-accent rounded-lg hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-accent transition-all duration-200"
                >
                    {isCopied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
                    {isCopied ? t.resultDisplay.copiedButton : t.resultDisplay.copyButton}
                </button>
            </div>
            <div className="p-4 sm:p-6 grid grid-cols-1 gap-4">
                <ResultSection title={t.resultSections.role}>{result.role}</ResultSection>
                <ResultSection title={t.resultSections.objective}>{result.objective}</ResultSection>
                <ResultSection title={t.resultSections.context}>{result.context}</ResultSection>
                <ResultSection title={t.resultSections.instructions}>
                    <ul className="list-decimal pl-5 space-y-1">
                        {result.instructions.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </ResultSection>
                <ResultSection title={t.resultSections.output_format}>{result.output_format}</ResultSection>
                <ResultSection title={t.resultSections.constraints}>
                    <ul className="list-disc pl-5 space-y-1">
                        {result.constraints.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </ResultSection>
                <ResultSection title={t.resultSections.evaluation_criteria}>
                     <ul className="list-disc pl-5 space-y-1">
                        {result.evaluation_criteria.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </ResultSection>
            </div>
        </div>
    );
};
