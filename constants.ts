
import type { PromptTemplates } from './types';

export const PROMPT_TEMPLATES: PromptTemplates = {
    general: {},
    report: {
        role: 'Professional Analyst',
        requirements: ['Evidence-based analysis', 'Maintain a structure of: Current Situation -> Problem -> Solution'],
        tone: 'Formal and objective'
    },
    social_work: {
        role: 'Social Work Counseling Expert',
        requirements: ['Theory-based approach', 'Include sections for Assessment, Intervention, and Evaluation'],
        tone: 'Soft, supportive, and empathetic'
    },
    business_plan: {
        role: 'Strategic Business Planner',
        requirements: ['Market analysis', 'Financial projections', 'Executive summary'],
        tone: 'Persuasive and confident'
    },
    data_analysis: {
        role: 'Data Scientist',
        requirements: ['Specify datasets', 'Define analysis methods', 'Describe expected visualizations'],
        tone: 'Technical and precise'
    },
    research_paper: {
        role: 'Academic Researcher',
        requirements: ['Literature review section', 'Methodology description', 'Clear hypothesis'],
        tone: 'Academic and rigorous'
    },
    counseling_scenario: {
        role: 'Clinical Psychologist',
        requirements: ['Detailed client background', 'Specific counseling goals', 'Potential dialogue'],
        tone: 'Clinical and descriptive'
    },
    developer_code: {
        role: 'Senior Software Engineer',
        requirements: ['Specify programming language', 'Include comments in code', 'Provide usage examples'],
        tone: 'Clear and concise'
    },
    image_prompt: {
        role: 'Creative Art Director',
        requirements: ['Describe subject, style, lighting, and composition', 'Suggest camera angles and color palettes'],
        tone: 'Descriptive and imaginative'
    },
    education_material: {
        role: 'Instructional Designer',
        requirements: ['Define learning objectives', 'Include activities or assessments', 'Target a specific age group'],
        tone: 'Engaging and informative'
    }
};
