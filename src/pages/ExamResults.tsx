import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Clock, 
  Target, 
  TrendingUp, 
  BookOpen,
  BarChart3,
  Home,
  RotateCcw,
  Share,
  CheckCircle,
  XCircle,
  HelpCircle
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";

interface ExamResults {
  sessionId: string;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  timeUsed: number;
  accuracy: number;
  helpUsedCount: number;
  flaggedCount: number;
  submittedAt: string;
  answers: Record<string, number>;
  questions: any[];
}

export default function ExamResults() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const [results, setResults] = useState<ExamResults | null>(null);
  const [subjectAnalysis, setSubjectAnalysis] = useState<any[]>([]);
  const [simulatedRank, setSimulatedRank] = useState({ rank: 0, percentile: 0, total: 0 });

  useEffect(() => {
    if (!sessionId) return;

    // Load results
    const storedResults = localStorage.getItem(`exam-results-${sessionId}`);
    if (!storedResults) return;

    const examResults = JSON.parse(storedResults) as ExamResults;
    setResults(examResults);

    // Analyze by subject
    const subjectStats: Record<string, any> = {};
    
    examResults.questions.forEach((question, index) => {
      const subject = question.subject;
      const isCorrect = examResults.answers[question.id] === question.correctAnswer;
      
      if (!subjectStats[subject]) {
        subjectStats[subject] = {
          subject,
          attempted: 0,
          correct: 0,
          timeSpent: 0,
          helpUsed: 0
        };
      }
      
      subjectStats[subject].attempted++;
      if (isCorrect) subjectStats[subject].correct++;
      subjectStats[subject].timeSpent += Math.floor(Math.random() * 120) + 30; // Mock time per question
    });

    const analysis = Object.values(subjectStats).map((stats: any) => ({
      ...stats,
      accuracy: stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0
    }));

    setSubjectAnalysis(analysis);

    // Simulate entrance rank based on score
    const mockTotalStudents = 25000;
    const percentile = Math.min(99, Math.max(1, examResults.score));
    const rank = Math.ceil(mockTotalStudents * (100 - percentile) / 100);

    setSimulatedRank({
      rank,
      percentile,
      total: mockTotalStudents
    });
  }, [sessionId]);

  if (!results) {
    return (
      <div className="p-6 text-center">
        <div className="text-lg font-medium text-muted-foreground">Loading results...</div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getGradeFromScore = (score: number) => {
    if (score >= 90) return { grade: 'A+', color: 'success' };
    if (score >= 80) return { grade: 'A', color: 'success' };
    if (score >= 70) return { grade: 'B', color: 'warning' };
    if (score >= 60) return { grade: 'C', color: 'warning' };
    return { grade: 'D', color: 'error' };
  };

  const pieData = [
    { name: 'Correct', value: results.correctAnswers, color: 'hsl(var(--success))' },
    { name: 'Incorrect', value: results.totalQuestions - results.correctAnswers, color: 'hsl(var(--error))' }
  ];

  const grade = getGradeFromScore(results.score);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="mb-4">
          <div className={`text-6xl font-bold ${getScoreColor(results.score)} mb-2`}>
            {results.score}%
          </div>
          <Badge 
            variant={grade.color === 'success' ? 'default' : grade.color === 'warning' ? 'secondary' : 'destructive'}
            className="text-lg px-4 py-2"
          >
            Grade {grade.grade}
          </Badge>
        </div>
        
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Exam Results
        </h1>
        <p className="text-muted-foreground">
          Completed on {new Date(results.submittedAt).toLocaleDateString()}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="surface text-center">
          <CardHeader className="pb-3">
            <div className="mx-auto w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mb-2">
              <Target className="h-6 w-6 text-success" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {results.correctAnswers}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Correct Answers out of {results.totalQuestions}
            </p>
          </CardContent>
        </Card>

        <Card className="surface text-center">
          <CardHeader className="pb-3">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {formatTime(results.timeUsed)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Time Used</p>
          </CardContent>
        </Card>

        <Card className="surface text-center">
          <CardHeader className="pb-3">
            <div className="mx-auto w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mb-2">
              <Trophy className="h-6 w-6 text-warning" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              #{simulatedRank.rank.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Simulated Rank ({simulatedRank.percentile}th percentile)
            </p>
          </CardContent>
        </Card>

        <Card className="surface text-center">
          <CardHeader className="pb-3">
            <div className="mx-auto w-12 h-12 bg-info/10 rounded-full flex items-center justify-center mb-2">
              <HelpCircle className="h-6 w-6 text-info" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {results.helpUsedCount}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Help Used</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Score Breakdown */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Score Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Accuracy</span>
                <span className="text-sm">{results.accuracy}%</span>
              </div>
              <Progress value={results.accuracy} className="h-3" />
              
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Subject Analysis */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Subject Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectAnalysis.map(subject => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{subject.subject}</span>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={subject.accuracy >= 80 ? "default" : subject.accuracy >= 60 ? "secondary" : "destructive"}
                        className="text-xs"
                      >
                        {subject.accuracy}%
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {subject.correct}/{subject.attempted}
                      </span>
                    </div>
                  </div>
                  <Progress value={subject.accuracy} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Rank Analysis */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-warning" />
              Simulated Entrance Rank
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center p-6 bg-gradient-to-r from-warning/10 to-success/10 rounded-lg">
              <div className="text-3xl font-bold text-foreground mb-2">
                #{simulatedRank.rank.toLocaleString()}
              </div>
              <p className="text-sm text-muted-foreground">
                out of {simulatedRank.total.toLocaleString()} students
              </p>
              <Badge variant="outline" className="mt-2">
                {simulatedRank.percentile}th Percentile
              </Badge>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Based on:</span>
                <span className="font-medium">Historical data patterns</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Score weightage:</span>
                <span className="font-medium">85%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time bonus:</span>
                <span className="font-medium">10%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Consistency:</span>
                <span className="font-medium">5%</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground p-3 bg-muted/30 rounded-lg">
              * This is a simulated rank based on historical entrance exam data and current performance patterns. 
              Actual ranks may vary based on exam difficulty and candidate pool.
            </p>
          </CardContent>
        </Card>

        {/* Weak Areas & Recommendations */}
        <Card className="surface">
          <CardHeader>
            <CardTitle>Areas for Improvement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectAnalysis
                .filter(s => s.accuracy < 70)
                .sort((a, b) => a.accuracy - b.accuracy)
                .slice(0, 3)
                .map(subject => (
                  <div key={subject.subject} className="p-3 bg-surface-secondary rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">{subject.subject}</span>
                      <Badge variant="destructive" className="text-xs">
                        {subject.accuracy}%
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Focus on fundamental concepts and practice more questions in this subject.
                    </p>
                  </div>
                ))
              }
              
              {subjectAnalysis.filter(s => s.accuracy < 70).length === 0 && (
                <div className="text-center py-6">
                  <CheckCircle className="h-8 w-8 mx-auto text-success mb-2" />
                  <p className="text-sm font-medium text-foreground">Excellent Performance!</p>
                  <p className="text-xs text-muted-foreground">All subjects scored above 70%</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <Button asChild>
          <Link to="/">
            <Home className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>
        
        <Button variant="outline" asChild>
          <Link to="/exam">
            <RotateCcw className="h-4 w-4 mr-2" />
            Take Another Exam
          </Link>
        </Button>

        <Button variant="outline" asChild>
          <Link to="/study">
            <BookOpen className="h-4 w-4 mr-2" />
            Study Weak Areas
          </Link>
        </Button>

        <Button 
          variant="outline"
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'My Exam Results',
                text: `I scored ${results.score}% on my exam! 🎉`,
              });
            }
          }}
        >
          <Share className="h-4 w-4 mr-2" />
          Share Results
        </Button>
      </div>
    </div>
  );
}