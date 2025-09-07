// Study Store for tracking progress and analytics

export interface Question {
  id: string;
  subject: string;
  chapter: string;
  topic: string;
  subtopic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  solutionSteps: string[];
}

export interface StudySession {
  id: string;
  subject: string;
  startTime: Date;
  endTime?: Date;
  questionsAttempted: number;
  correctAnswers: number;
  timeSpent: number;
  helpUsed: number;
}

export interface ChapterProgress {
  subject: string;
  chapter: string;
  totalTopics: number;
  completedTopics: number;
  accuracy: number;
  timeSpent: number;
}

class StudyStore {
  private storageKey = 'exam-prep-study-data';
  
  // Mock syllabus structure
  readonly syllabus = {
    'Mathematics': {
      'Algebra': ['Linear Equations', 'Quadratic Equations', 'Polynomials', 'Sequences', 'Matrices', 'Determinants', 'Complex Numbers', 'Binomial Theorem', 'Permutation & Combination', 'Probability'],
      'Calculus': ['Limits', 'Derivatives', 'Applications of Derivatives', 'Integrals', 'Applications of Integrals', 'Differential Equations', 'Vector Calculus', 'Multiple Integrals', 'Series', 'Fourier Analysis'],
      'Geometry': ['Coordinate Geometry', 'Straight Lines', 'Circles', 'Conic Sections', '3D Geometry', 'Vectors', 'Trigonometry', 'Heights & Distances', 'Properties of Triangles', 'Mensuration'],
      'Statistics': ['Mean & Median', 'Standard Deviation', 'Probability Distribution', 'Regression', 'Correlation', 'Sampling', 'Hypothesis Testing', 'Chi-Square', 'ANOVA', 'Time Series'],
      'Number Theory': ['Prime Numbers', 'GCD & LCM', 'Modular Arithmetic', 'Diophantine Equations', 'Divisibility', 'Mathematical Induction', 'Pigeonhole Principle', 'Inclusion-Exclusion', 'Graph Theory', 'Combinatorics'],
      'Applied Math': ['Optimization', 'Game Theory', 'Linear Programming', 'Operations Research', 'Numerical Methods', 'Mathematical Modeling', 'Discrete Mathematics', 'Logic & Sets', 'Boolean Algebra', 'Algorithms'],
      'Advanced Topics': ['Real Analysis', 'Abstract Algebra', 'Topology', 'Complex Analysis', 'Partial Differential Equations', 'Functional Analysis', 'Measure Theory', 'Category Theory', 'Algebraic Geometry', 'Number Theory'],
      'Competitive Math': ['Olympiad Problems', 'Contest Techniques', 'Problem Solving', 'Mathematical Reasoning', 'Proof Techniques', 'Advanced Geometry', 'Advanced Algebra', 'Advanced Combinatorics', 'Advanced Number Theory', 'Mathematical Essays']
    },
    'Physics': {
      'Mechanics': ['Kinematics', 'Laws of Motion', 'Work & Energy', 'Rotational Motion', 'Gravitation', 'Simple Harmonic Motion', 'Elastic Properties', 'Fluid Mechanics', 'Surface Tension', 'Viscosity'],
      'Thermodynamics': ['Temperature & Heat', 'Thermal Expansion', 'Calorimetry', 'Heat Transfer', 'Laws of Thermodynamics', 'Kinetic Theory', 'Gas Laws', 'Entropy', 'Heat Engines', 'Refrigeration'],
      'Electricity': ['Electric Field', 'Electric Potential', 'Capacitance', 'Current Electricity', 'Resistance', 'Kirchhoffs Laws', 'Magnetic Effects', 'Electromagnetic Induction', 'Alternating Current', 'Power'],
      'Magnetism': ['Magnetic Field', 'Force on Moving Charge', 'Magnetic Dipole', 'Earth\'s Magnetism', 'Electromagnetic Waves', 'Displacement Current', 'Inductance', 'Transformers', 'Generators', 'Motors'],
      'Optics': ['Ray Optics', 'Reflection', 'Refraction', 'Total Internal Reflection', 'Lenses', 'Mirrors', 'Optical Instruments', 'Wave Optics', 'Interference', 'Diffraction'],
      'Modern Physics': ['Photoelectric Effect', 'Atomic Structure', 'Bohr Model', 'X-rays', 'Radioactivity', 'Nuclear Physics', 'Semiconductors', 'Electronic Devices', 'Communication Systems', 'Dual Nature'],
      'Waves': ['Wave Motion', 'Sound Waves', 'Doppler Effect', 'Resonance', 'Beats', 'Stationary Waves', 'Acoustic Phenomena', 'Ultrasonic Waves', 'Wave Interference', 'Wave Propagation'],
      'Experimental Physics': ['Measurement & Errors', 'Significant Figures', 'Units & Dimensions', 'Experimental Techniques', 'Data Analysis', 'Laboratory Methods', 'Instrumentation', 'Error Analysis', 'Scientific Method', 'Research Methodology']
    },
    'Chemistry': {
      'Physical Chemistry': ['Atomic Structure', 'Chemical Bonding', 'Thermodynamics', 'Chemical Equilibrium', 'Ionic Equilibrium', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'Solutions', 'Solid State'],
      'Inorganic Chemistry': ['Periodic Table', 'Chemical Bonding', 'Coordination Compounds', 'Main Group Elements', 'Transition Elements', 'Lanthanides & Actinides', 'Metallurgy', 'Salt Analysis', 'Hydrogen', 'Environmental Chemistry'],
      'Organic Chemistry': ['Basic Concepts', 'Isomerism', 'Hydrocarbons', 'Organic Halogen Compounds', 'Alcohols & Ethers', 'Aldehydes & Ketones', 'Carboxylic Acids', 'Nitrogen Compounds', 'Biomolecules', 'Polymers'],
      'Analytical Chemistry': ['Qualitative Analysis', 'Quantitative Analysis', 'Instrumental Methods', 'Chromatography', 'Spectroscopy', 'Electroanalytical Methods', 'Thermal Analysis', 'Separation Techniques', 'Quality Control', 'Analytical Statistics'],
      'Biochemistry': ['Carbohydrates', 'Proteins', 'Lipids', 'Nucleic Acids', 'Enzymes', 'Metabolism', 'Photosynthesis', 'Respiration', 'Hormones', 'Vitamins'],
      'Environmental Chemistry': ['Air Pollution', 'Water Pollution', 'Soil Chemistry', 'Green Chemistry', 'Ozone Depletion', 'Greenhouse Effect', 'Acid Rain', 'Chemical Waste', 'Sustainable Chemistry', 'Toxicology'],
      'Industrial Chemistry': ['Chemical Industries', 'Catalysis', 'Corrosion', 'Fuels', 'Fertilizers', 'Petrochemicals', 'Pharmaceuticals', 'Food Chemistry', 'Materials Chemistry', 'Nanotechnology'],
      'Advanced Chemistry': ['Quantum Chemistry', 'Statistical Mechanics', 'Chemical Thermodynamics', 'Molecular Spectroscopy', 'Photochemistry', 'Electrochemical Systems', 'Advanced Organic Synthesis', 'Organometallic Chemistry', 'Supramolecular Chemistry', 'Chemical Biology']
    },
    'Biology': {
      'Cell Biology': ['Cell Structure', 'Cell Division', 'Cell Cycle', 'Cellular Respiration', 'Photosynthesis', 'Cell Membrane', 'Organelles', 'Protein Synthesis', 'Cell Signaling', 'Cell Death'],
      'Genetics': ['Mendels Laws', 'Chromosomal Theory', 'Genetic Mapping', 'Population Genetics', 'Molecular Genetics', 'Gene Expression', 'Genetic Disorders', 'Biotechnology', 'Gene Therapy', 'Genomics'],
      'Evolution': ['Origin of Life', 'Natural Selection', 'Speciation', 'Molecular Evolution', 'Human Evolution', 'Biogeography', 'Phylogeny', 'Evolutionary Genetics', 'Coevolution', 'Evolutionary Ecology'],
      'Ecology': ['Ecosystem', 'Food Chains', 'Energy Flow', 'Biogeochemical Cycles', 'Population Ecology', 'Community Ecology', 'Biodiversity', 'Conservation Biology', 'Environmental Biology', 'Restoration Ecology'],
      'Human Physiology': ['Digestive System', 'Respiratory System', 'Circulatory System', 'Excretory System', 'Nervous System', 'Endocrine System', 'Reproductive System', 'Immune System', 'Locomotion', 'Coordination'],
      'Plant Biology': ['Plant Anatomy', 'Plant Physiology', 'Photosynthesis', 'Plant Hormones', 'Plant Reproduction', 'Plant Pathology', 'Plant Ecology', 'Plant Biotechnology', 'Agricultural Biology', 'Plant Breeding'],
      'Microbiology': ['Bacteria', 'Viruses', 'Fungi', 'Protists', 'Microbial Genetics', 'Microbial Physiology', 'Microbial Ecology', 'Medical Microbiology', 'Applied Microbiology', 'Immunology'],
      'Biotechnology': ['Genetic Engineering', 'Tissue Culture', 'Bioinformatics', 'Bioprocessing', 'Medical Biotechnology', 'Agricultural Biotechnology', 'Environmental Biotechnology', 'Industrial Biotechnology', 'Biosafety', 'Ethics in Biotechnology']
    },
    'English': {
      'Grammar': ['Parts of Speech', 'Tenses', 'Voice', 'Narration', 'Subject-Verb Agreement', 'Conditionals', 'Modals', 'Articles', 'Prepositions', 'Conjunctions'],
      'Vocabulary': ['Synonyms', 'Antonyms', 'One Word Substitution', 'Idioms & Phrases', 'Word Formation', 'Etymology', 'Collocations', 'Phrasal Verbs', 'Academic Vocabulary', 'Technical Terms'],
      'Reading Comprehension': ['Inference', 'Main Ideas', 'Supporting Details', 'Authors Tone', 'Text Structure', 'Critical Reading', 'Speed Reading', 'Skimming & Scanning', 'Reading Strategies', 'Text Analysis'],
      'Writing Skills': ['Essay Writing', 'Letter Writing', 'Report Writing', 'Paragraph Development', 'Coherence & Cohesion', 'Argumentative Writing', 'Descriptive Writing', 'Narrative Writing', 'Persuasive Writing', 'Technical Writing'],
      'Literature': ['Poetry Analysis', 'Prose Analysis', 'Drama', 'Literary Devices', 'Themes & Motifs', 'Character Analysis', 'Plot Structure', 'Literary Criticism', 'Comparative Literature', 'World Literature'],
      'Communication Skills': ['Public Speaking', 'Presentation Skills', 'Listening Skills', 'Non-verbal Communication', 'Interview Skills', 'Group Discussion', 'Debate', 'Conversation Skills', 'Professional Communication', 'Cross-cultural Communication'],
      'Language Skills': ['Pronunciation', 'Intonation', 'Stress Patterns', 'Accent Reduction', 'Fluency Development', 'Listening Comprehension', 'Speaking Practice', 'Language Learning Strategies', 'Error Correction', 'Language Assessment'],
      'Applied English': ['Business English', 'Academic English', 'Legal English', 'Medical English', 'Scientific English', 'Technical Communication', 'Media Language', 'Digital Literacy', 'Research Skills', 'Citation & Referencing']
    }
  };

  getStoredData() {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : {
      sessions: [],
      questionsAnswered: [],
      chapterProgress: {}
    };
  }

  saveData(data: any) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  // Analytics methods
  getStudyStats() {
    const data = this.getStoredData();
    const sessions = data.sessions || [];
    
    const totalQuestions = data.questionsAnswered?.length || 0;
    const correctAnswers = data.questionsAnswered?.filter((q: any) => q.isCorrect).length || 0;
    const accuracy = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;
    
    const totalTime = sessions.reduce((sum: number, session: any) => sum + (session.timeSpent || 0), 0);
    const avgTimePerQuestion = totalQuestions > 0 ? totalTime / totalQuestions : 0;
    
    // Calculate streak (consecutive days with study activity)
    const studyDays = [...new Set(sessions.map((s: any) => {
      const startTime = s.startTime;
      if (typeof startTime === 'string' || startTime instanceof Date) {
        return new Date(startTime).toDateString();
      }
      return new Date().toDateString();
    }))]
      .sort((a: string, b: string) => new Date(b).getTime() - new Date(a).getTime());
    
    let streak = 0;
    const today = new Date().toDateString();
    
    for (const studyDay of studyDays) {
      try {
        if (typeof studyDay === 'string') {
          const dayDiff = Math.floor((Date.now() - new Date(studyDay).getTime()) / (1000 * 60 * 60 * 24));
          if (dayDiff === streak) {
            streak++;
          } else {
            break;
          }
        }
      } catch {
        break;
      }
    }

    return {
      totalQuestions,
      accuracy: Math.round(accuracy),
      avgTimePerQuestion: Math.round(avgTimePerQuestion),
      streak,
      totalSessions: sessions.length,
      totalTimeSpent: Math.round(totalTime)
    };
  }

  getChapterProgress() {
    const data = this.getStoredData();
    const questionsAnswered = data.questionsAnswered || [];
    
    const progress: ChapterProgress[] = [];
    
    Object.entries(this.syllabus).forEach(([subject, chapters]) => {
      Object.entries(chapters).forEach(([chapter, topics]) => {
        const chapterQuestions = questionsAnswered.filter((q: any) => 
          q.subject === subject && q.chapter === chapter
        );
        
        const completedTopics = new Set(chapterQuestions.map((q: any) => q.topic)).size;
        const correctAnswers = chapterQuestions.filter((q: any) => q.isCorrect).length;
        const accuracy = chapterQuestions.length > 0 ? (correctAnswers / chapterQuestions.length) * 100 : 0;
        const timeSpent = chapterQuestions.reduce((sum: number, q: any) => sum + (q.timeSpent || 0), 0);
        
        progress.push({
          subject,
          chapter,
          totalTopics: topics.length,
          completedTopics,
          accuracy: Math.round(accuracy),
          timeSpent: Math.round(timeSpent)
        });
      });
    });
    
    return progress;
  }

  getWeakChapters(limit = 5) {
    return this.getChapterProgress()
      .filter(p => p.completedTopics > 0)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, limit);
  }

  recordStudySession(session: Omit<StudySession, 'id'>) {
    const data = this.getStoredData();
    const newSession = {
      ...session,
      id: Date.now().toString()
    };
    
    data.sessions = [...(data.sessions || []), newSession];
    this.saveData(data);
    return newSession.id;
  }

  recordQuestionAnswer(answer: {
    subject: string;
    chapter: string;
    topic: string;
    questionId: string;
    isCorrect: boolean;
    timeSpent: number;
    helpUsed: boolean;
  }) {
    const data = this.getStoredData();
    data.questionsAnswered = [...(data.questionsAnswered || []), {
      ...answer,
      timestamp: new Date().toISOString()
    }];
    this.saveData(data);
  }
}

export const studyStore = new StudyStore();