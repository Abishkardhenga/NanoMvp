// Query Accounting Service for Help/Chat Usage Tracking

export interface SubjectUsage {
  subject: string;
  queriesUsed: number;
  queriesRemaining: number;
  totalQueries: number;
}

export interface UsageStats {
  totalQueriesUsed: number;
  totalQueriesRemaining: number;
  subjects: SubjectUsage[];
}

class UsageService {
  private subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];
  private storage = 'exam-prep-usage';

  // Mock initial tokens per subject
  private defaultTokens = {
    'Mathematics': 1000,
    'Physics': 800,
    'Chemistry': 750,
    'Biology': 900,
    'English': 600
  };

  getUsageStats(): UsageStats {
    const stored = localStorage.getItem(this.storage);
    const data = stored ? JSON.parse(stored) : {};
    
    const subjects = this.subjects.map(subject => {
      const used = data[subject] || 0;
      const total = this.defaultTokens[subject] || 1000;
      return {
        subject,
        queriesUsed: used,
        queriesRemaining: Math.max(0, total - used),
        totalQueries: total
      };
    });

    return {
      totalQueriesUsed: subjects.reduce((sum, s) => sum + s.queriesUsed, 0),
      totalQueriesRemaining: subjects.reduce((sum, s) => sum + s.queriesRemaining, 0),
      subjects
    };
  }

  consumeQuery(subject: string): boolean {
    const stats = this.getUsageStats();
    const subjectStats = stats.subjects.find(s => s.subject === subject);
    
    if (!subjectStats || subjectStats.queriesRemaining <= 0) {
      return false;
    }

    const stored = localStorage.getItem(this.storage);
    const data = stored ? JSON.parse(stored) : {};
    data[subject] = (data[subject] || 0) + 1;
    localStorage.setItem(this.storage, JSON.stringify(data));
    
    return true;
  }

  addTokens(subject: string, tokens: number) {
    // Simulate token purchase by reducing used queries
    const stored = localStorage.getItem(this.storage);
    const data = stored ? JSON.parse(stored) : {};
    data[subject] = Math.max(0, (data[subject] || 0) - tokens);
    localStorage.setItem(this.storage, JSON.stringify(data));
  }

  getRemainingTokens(subject: string): number {
    const stats = this.getUsageStats();
    const subjectStats = stats.subjects.find(s => s.subject === subject);
    return subjectStats?.queriesRemaining || 0;
  }
}

export const usageService = new UsageService();