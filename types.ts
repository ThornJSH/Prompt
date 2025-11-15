
export interface ExpandedPrompt {
    role: string;
    objective: string;
    context: string;
    instructions: string[];
    output_format: string;
    constraints: string[];
    evaluation_criteria: string[];
}

export interface PromptTemplate {
    role?: string;
    requirements?: string[];
    tone?: string;
}

export interface PromptTemplates {
    [key: string]: PromptTemplate;
}
