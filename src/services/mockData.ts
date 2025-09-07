// Mock data generators for the exam preparation platform

import { Question } from './studyStore';

// Generate mock questions for study area
export const generateMockQuestions = (subject: string, chapter?: string, topic?: string): Question[] => {
  const mockQuestions: Question[] = [];
  
  // Sample questions for different subjects
  const questionTemplates = {
    Mathematics: [
      {
        question: "If f(x) = 2x² - 3x + 1, what is f'(2)?",
        options: ["5", "7", "3", "1"],
        correctAnswer: 0,
        explanation: "Using the power rule, f'(x) = 4x - 3. Substituting x = 2: f'(2) = 4(2) - 3 = 8 - 3 = 5.",
        solutionSteps: [
          "Apply the power rule: d/dx(ax^n) = n·ax^(n-1)",
          "f'(x) = d/dx(2x²) - d/dx(3x) + d/dx(1)",
          "f'(x) = 2·2x - 3 + 0 = 4x - 3",
          "Substitute x = 2: f'(2) = 4(2) - 3 = 8 - 3 = 5"
        ]
      },
      {
        question: "What is the limit of (x² - 4)/(x - 2) as x approaches 2?",
        options: ["0", "2", "4", "undefined"],
        correctAnswer: 2,
        explanation: "Factor the numerator: (x² - 4) = (x - 2)(x + 2). Cancel (x - 2) terms, leaving x + 2. As x → 2, the limit is 2 + 2 = 4.",
        solutionSteps: [
          "Factor the numerator: x² - 4 = (x - 2)(x + 2)",
          "Rewrite: [(x - 2)(x + 2)]/(x - 2)",
          "Cancel the common factor (x - 2): x + 2",
          "Take the limit: lim(x→2) (x + 2) = 2 + 2 = 4"
        ]
      }
    ],
    Physics: [
      {
        question: "A ball is thrown vertically upward with initial velocity 20 m/s. How high does it rise? (g = 10 m/s²)",
        options: ["10 m", "20 m", "30 m", "40 m"],
        correctAnswer: 1,
        explanation: "At maximum height, final velocity = 0. Using v² = u² - 2gh, where v = 0, u = 20 m/s, g = 10 m/s². Solving: 0 = 400 - 20h, so h = 20 m.",
        solutionSteps: [
          "At maximum height, final velocity v = 0",
          "Use kinematic equation: v² = u² - 2gh",
          "Substitute values: 0² = 20² - 2(10)h",
          "Solve: 0 = 400 - 20h, therefore h = 20 m"
        ]
      },
      {
        question: "What is the acceleration of a 2 kg object when a 10 N force is applied?",
        options: ["2 m/s²", "5 m/s²", "10 m/s²", "20 m/s²"],
        correctAnswer: 1,
        explanation: "Using Newton's second law F = ma, where F = 10 N and m = 2 kg. Solving: a = F/m = 10/2 = 5 m/s².",
        solutionSteps: [
          "Apply Newton's second law: F = ma",
          "Given: F = 10 N, m = 2 kg",
          "Rearrange to find acceleration: a = F/m",
          "Calculate: a = 10 N / 2 kg = 5 m/s²"
        ]
      }
    ],
    Chemistry: [
      {
        question: "What is the pH of a 0.1 M HCl solution?",
        options: ["1", "2", "7", "14"],
        correctAnswer: 0,
        explanation: "HCl is a strong acid that completely ionizes. [H⁺] = 0.1 M. pH = -log[H⁺] = -log(0.1) = -log(10⁻¹) = 1.",
        solutionSteps: [
          "HCl is a strong acid that completely dissociates",
          "HCl → H⁺ + Cl⁻, so [H⁺] = 0.1 M",
          "pH = -log₁₀[H⁺]",
          "pH = -log₁₀(0.1) = -log₁₀(10⁻¹) = 1"
        ]
      },
      {
        question: "How many moles are in 22.4 L of CO₂ at STP?",
        options: ["0.5 mol", "1 mol", "2 mol", "22.4 mol"],
        correctAnswer: 1,
        explanation: "At STP (Standard Temperature and Pressure), 1 mole of any gas occupies 22.4 L. Therefore, 22.4 L of CO₂ contains 1 mole.",
        solutionSteps: [
          "At STP, 1 mole of any gas = 22.4 L (molar volume)",
          "Given volume of CO₂ = 22.4 L",
          "Use the relationship: moles = Volume / Molar volume",
          "moles = 22.4 L / 22.4 L/mol = 1 mol"
        ]
      }
    ],
    Biology: [
      {
        question: "Which organelle is responsible for photosynthesis in plant cells?",
        options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"],
        correctAnswer: 1,
        explanation: "Chloroplasts contain chlorophyll and are the sites of photosynthesis in plant cells, where light energy is converted to chemical energy.",
        solutionSteps: [
          "Photosynthesis converts light energy to chemical energy",
          "This process requires chlorophyll pigment",
          "Chloroplasts contain chlorophyll and other photosynthetic machinery",
          "Therefore, chloroplasts are the organelles responsible for photosynthesis"
        ]
      },
      {
        question: "What is the basic unit of heredity?",
        options: ["Chromosome", "Gene", "DNA", "RNA"],
        correctAnswer: 1,
        explanation: "A gene is the basic unit of heredity that carries genetic information from parents to offspring and determines specific traits.",
        solutionSteps: [
          "Heredity involves passing traits from parents to offspring",
          "Traits are determined by specific sequences of DNA",
          "These specific DNA sequences are called genes",
          "Therefore, genes are the basic units of heredity"
        ]
      }
    ],
    English: [
      {
        question: "Choose the correct passive voice form: 'The teacher explains the lesson.'",
        options: [
          "The lesson is explained by the teacher.",
          "The lesson was explained by the teacher.", 
          "The lesson has been explained by the teacher.",
          "The lesson will be explained by the teacher."
        ],
        correctAnswer: 0,
        explanation: "The original sentence is in simple present tense, so the passive voice should also be in simple present: 'is explained'.",
        solutionSteps: [
          "Identify the tense: 'explains' is simple present tense",
          "Structure for passive voice: Object + be verb + past participle + by + subject",
          "Present tense 'be' verb with singular subject: 'is'",
          "Result: 'The lesson is explained by the teacher.'"
        ]
      },
      {
        question: "What is the synonym of 'abundant'?",
        options: ["Scarce", "Plentiful", "Rare", "Limited"],
        correctAnswer: 1,
        explanation: "'Abundant' means existing in large quantities or more than adequate. 'Plentiful' has the same meaning.",
        solutionSteps: [
          "Define 'abundant': existing in large quantities",
          "Evaluate options: Scarce = limited, Rare = uncommon, Limited = restricted",
          "Plentiful = existing in large amounts",
          "Therefore, 'plentiful' is the synonym of 'abundant'"
        ]
      }
    ]
  };

  const templates = questionTemplates[subject] || questionTemplates.Mathematics;
  
  for (let i = 0; i < 20; i++) {
    const template = templates[i % templates.length];
    mockQuestions.push({
      id: `q_${subject}_${i}`,
      subject,
      chapter: chapter || 'General',
      topic: topic || 'Basic Concepts',
      subtopic: `Subtopic ${i + 1}`,
      difficulty: ['Easy', 'Medium', 'Hard'][i % 3] as 'Easy' | 'Medium' | 'Hard',
      estimatedTime: 90 + (i % 3) * 30,
      question: template.question,
      options: template.options,
      correctAnswer: template.correctAnswer,
      explanation: template.explanation,
      solutionSteps: template.solutionSteps
    });
  }
  
  return mockQuestions;
};

// Generate mock analytics data
export const generateMockAnalytics = () => {
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return date.toISOString().split('T')[0];
  });

  return {
    studyTimeByDay: last30Days.map(date => ({
      date,
      minutes: Math.floor(Math.random() * 120) + 30
    })),
    studyTimeByHour: Array.from({ length: 24 }, (_, hour) => ({
      hour,
      sessions: Math.floor(Math.random() * 10)
    })),
    questionsPerHour: Array.from({ length: 12 }, (_, i) => ({
      hour: `${8 + i}:00`,
      questions: Math.floor(Math.random() * 25) + 5
    })),
    leaderboard: [
      { rank: 1, name: 'Arjun Sharma', score: 2847, accuracy: 94 },
      { rank: 2, name: 'Priya Patel', score: 2756, accuracy: 91 },
      { rank: 3, name: 'Ravi Kumar', score: 2689, accuracy: 89 },
      { rank: 4, name: 'Sneha Gupta', score: 2634, accuracy: 87 },
      { rank: 5, name: 'You', score: 2578, accuracy: 85 },
      { rank: 6, name: 'Amit Singh', score: 2512, accuracy: 83 },
      { rank: 7, name: 'Kavya Reddy', score: 2467, accuracy: 82 }
    ],
    recentTests: [
      { date: '2024-01-15', subject: 'Mathematics', score: 87, accuracy: 87, timeUsed: '45 min', rank: 23 },
      { date: '2024-01-12', subject: 'Physics', score: 82, accuracy: 82, timeUsed: '38 min', rank: 31 },
      { date: '2024-01-10', subject: 'Chemistry', score: 91, accuracy: 91, timeUsed: '42 min', rank: 18 },
      { date: '2024-01-08', subject: 'Biology', score: 78, accuracy: 78, timeUsed: '47 min', rank: 45 },
      { date: '2024-01-05', subject: 'English', score: 89, accuracy: 89, timeUsed: '35 min', rank: 21 }
    ]
  };
};