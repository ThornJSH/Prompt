
import { GoogleGenAI, Type } from "@google/genai";
import type { ExpandedPrompt, PromptTemplate } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        role: { type: Type.STRING, description: 'The persona or role the AI should adopt.' },
        objective: { type: Type.STRING, description: 'The primary goal or desired outcome of the prompt.' },
        context: { type: Type.STRING, description: 'Background information or context for the request.' },
        instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of detailed, step-by-step instructions.'
        },
        output_format: { type: Type.STRING, description: 'The desired format for the output (e.g., markdown, JSON, a list).' },
        constraints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of limitations or rules to follow.'
        },
        evaluation_criteria: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of criteria to judge the quality of the output.'
        }
    },
    required: ['role', 'objective', 'context', 'instructions', 'output_format', 'constraints', 'evaluation_criteria'],
};

function buildSystemInstruction(template: PromptTemplate, language: 'ko' | 'en'): string {
    let instruction = `You are an engine that expands a user's short request into a structured, expert-level prompt.
    Analyze the user's input and generate a detailed prompt with the following components: Role, Objective, Context, Instructions, Output Format, Constraints, and Evaluation Criteria.
    `;

    if (template.role) {
        instruction += `\nThe generated "Role" should be inspired by: "${template.role}".`;
    }
    if (template.tone) {
        instruction += `\nEnsure the overall tone of the generated prompt reflects a "${template.tone}" style.`;
    }
    if (template.requirements && template.requirements.length > 0) {
        instruction += `\nThe final prompt must incorporate these key requirements: ${template.requirements.join(', ')}.`;
    }

    const languageName = language === 'ko' ? 'Korean (한국어)' : 'English';
    instruction += `\n\nIMPORTANT: The generated "Constraints" section MUST include a specific rule stating that the final output must be in ${languageName}. This is a critical requirement.`;

    return instruction;
}


export async function expandPrompt(userInput: string, template: PromptTemplate, language: 'ko' | 'en'): Promise<ExpandedPrompt> {
    const systemInstruction = buildSystemInstruction(template, language);

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `User's short request: "${userInput}"`,
            config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema: responseSchema,
                temperature: 0.7,
                topP: 0.9,
            }
        });
        
        const text = response.text.trim();
        // The API might wrap the JSON in markdown, so we strip it.
        const jsonStr = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');

        const parsedJson = JSON.parse(jsonStr);

        // Basic validation to ensure the parsed object matches the expected structure.
        if (typeof parsedJson.role === 'string' && Array.isArray(parsedJson.instructions)) {
             return parsedJson as ExpandedPrompt;
        } else {
            throw new Error("Parsed JSON does not match the expected structure.");
        }

    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to get a valid response from the AI model.");
    }
}