
export const translations = {
  ko: {
    headerTitle: 'AI 프롬프트 확장기',
    appDescription: '간단한 아이디어를 입력하시면, 상세하고 구조화된 프롬프트를 만들어 드립니다.',
    loaderText: '완벽한 프롬프트를 만들고 있습니다...',
    errorInputEmpty: '요청 내용을 입력해주세요.',
    errorGeneric: '프롬프트 확장에 실패했습니다. 콘솔에서 자세한 내용을 확인하세요.',
    promptForm: {
      purposeLabel: '1. 프롬프트 목적 선택',
      requestLabel: '2. 간단한 요청 입력',
      placeholder: '예: "원격 근무의 장점에 대한 블로그 포스트 작성"',
      expandButton: '자동으로 프롬프트 확장',
      expandingButton: '확장 중...',
      clearButton: '지우기',
    },
    resultDisplay: {
      title: '확장된 프롬프트',
      copyButton: '복사하기',
      copiedButton: '복사됨!',
    },
    resultSections: {
      role: '역할 (Role)',
      objective: '목표 (Objective)',
      context: '배경/맥락 (Context)',
      instructions: '세부 지시사항 (Instructions)',
      output_format: '출력 형식 (Output Format)',
      constraints: '제한 조건 (Constraints)',
      evaluation_criteria: '평가 기준 (Evaluation)',
    },
    promptTemplates: {
      general: {
        name: '일반 프롬프트 확장',
        description: '모든 종류의 요청에 사용할 수 있는 다목적 템플릿입니다.'
      },
      report: {
        name: '보고서 작성',
        description: '구조화되고 전문적인 보고서를 생성하기 위한 템플릿입니다.'
      },
      social_work: {
        name: '사회 복지 사례 분석',
        description: '이론적 프레임워크를 사용하여 사회 복지 사례를 분석하기 위한 템플릿입니다.'
      },
      business_plan: {
        name: '사업 계획서 / 제안서',
        description: '상세한 사업 계획서 및 제안서를 작성하기 위한 템플릿입니다.'
      },
      data_analysis: {
        name: '데이터 분석 요청',
        description: '데이터 분석을 요청하는 프롬프트를 생성하기 위한 템플릿입니다.'
      },
      research_paper: {
        name: '연구 / 논문',
        description: '연구 논문 및 학술 자료의 구조를 잡기 위한 템플릿입니다.'
      },
      counseling_scenario: {
        name: '상담 시나리오 생성',
        description: '훈련을 위한 현실적인 상담 시나리오를 만들기 위한 템플릿입니다.'
      },
      developer_code: {
        name: '개발자 코드 생성',
        description: '코드 스니펫을 설명하거나 생성하기 위한 템플릿입니다.'
      },
      image_prompt: {
        name: '이미지 생성 프롬프트',
        description: '이미지 생성 모델을 위한 상세한 프롬프트를 만들기 위한 템플릿입니다.'
      },
      education_material: {
        name: '교육 자료 제작',
        description: '수업 계획 및 교육 콘텐츠를 개발하기 위한 템플릿입니다.'
      }
    }
  },
  en: {
    headerTitle: 'AI Prompt Expander',
    appDescription: "Enter a simple idea, and we'll craft a detailed, structured prompt for you.",
    loaderText: 'Crafting the perfect prompt...',
    errorInputEmpty: 'Please enter a short request.',
    errorGeneric: 'Failed to expand the prompt. Please check the console for more details.',
    promptForm: {
      purposeLabel: '1. Select Prompt Purpose',
      requestLabel: '2. Enter Your Simple Request',
      placeholder: "e.g., 'write a blog post about the benefits of remote work'",
      expandButton: 'Auto-Expand Prompt',
      expandingButton: 'Expanding...',
      clearButton: 'Clear',
    },
    resultDisplay: {
      title: 'Expanded Prompt',
      copyButton: 'Copy',
      copiedButton: 'Copied!',
    },
    resultSections: {
      role: 'Role',
      objective: 'Objective',
      context: 'Context',
      instructions: 'Instructions',
      output_format: 'Output Format',
      constraints: 'Constraints',
      evaluation_criteria: 'Evaluation Criteria',
    },
    promptTemplates: {
      general: {
        name: 'General Prompt Expansion',
        description: 'A versatile template for any kind of request.'
      },
      report: {
        name: 'Report Writing',
        description: 'For generating structured and professional reports.'
      },
      social_work: {
        name: 'Social Work Case Analysis',
        description: 'For analyzing social work cases with theoretical frameworks.'
      },
      business_plan: {
        name: 'Business Plan / Proposal',
        description: 'For creating detailed business plans and proposals.'
      },
      data_analysis: {
        name: 'Data Analysis Request',
        description: 'For generating prompts to request data analysis.'
      },
      research_paper: {
        name: 'Research / Thesis',
        description: 'For structuring research papers and academic articles.'
      },
      counseling_scenario: {
        name: 'Counseling Scenario Generation',
        description: 'For creating realistic counseling scenarios for training.'
      },
      developer_code: {
        name: 'Developer Code Generation',
        description: 'For explaining or generating code snippets.'
      },
      image_prompt: {
        name: 'Image Generation Prompt',
        description: 'For crafting detailed prompts for image generation models.'
      },
      education_material: {
        name: 'Educational Material Creation',
        description: 'For developing lesson plans and educational content.'
      }
    }
  }
};
