import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Clock, 
  HelpCircle, 
  Flag, 
  ChevronLeft, 
  ChevronRight,
  Grid3X3,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { generateMockQuestions } from "@/services/mockData";
import { Question } from "@/services/studyStore";
import { usageService } from "@/services/usageService";
import { useToast } from "@/hooks/use-toast";

interface ExamSessionData {
  type: string;
  selectedSubject?: string;
  selectedChapters: string[];
  questionCount: number;
  duration: number;
  shuffleQuestions: boolean;
  showTimer: boolean;
  startTime: string;
  status: 'active' | 'completed';
}

export default function ExamSession() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [sessionData, setSessionData] = useState<ExamSessionData | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showNavigator, setShowNavigator] = useState(false);
  const [helpUsed, setHelpUsed] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!sessionId) return;

    // Load session data
    const storedSession = localStorage.getItem(`exam-session-${sessionId}`);
    if (!storedSession) {
      navigate('/exam');
      return;
    }

    const session = JSON.parse(storedSession) as ExamSessionData;
    setSessionData(session);

    // Calculate time remaining
    const startTime = new Date(session.startTime).getTime();
    const endTime = startTime + (session.duration * 60 * 1000);
    const now = Date.now();
    const remaining = Math.max(0, Math.floor((endTime - now) / 1000));
    setTimeRemaining(remaining);

    // Generate questions based on session config
    let examQuestions: Question[] = [];
    
    if (session.type === 'all') {
      // Generate mixed questions from all subjects
      const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];
      subjects.forEach(subject => {
        const subjectQuestions = generateMockQuestions(subject);
        examQuestions.push(...subjectQuestions.slice(0, Math.floor(session.questionCount / subjects.length)));
      });
    } else if (session.selectedSubject) {
      examQuestions = generateMockQuestions(session.selectedSubject);
    }

    // Shuffle if enabled
    if (session.shuffleQuestions) {
      examQuestions = examQuestions.sort(() => Math.random() - 0.5);
    }

    // Limit to requested count
    examQuestions = examQuestions.slice(0, session.questionCount);
    setQuestions(examQuestions);

    // Timer countdown
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [sessionId]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const selectAnswer = (questionId: string, optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const useHelp = (question: Question) => {
    const canConsume = usageService.consumeQuery(question.subject);
    
    if (canConsume) {
      setHelpUsed(prev => new Set(prev).add(question.id));
      toast({
        title: "Help Available",
        description: question.explanation,
      });
    } else {
      toast({
        title: "No tokens remaining",
        description: `Please purchase more tokens for ${question.subject}.`,
        variant: "destructive"
      });
    }
  };

  const navigateToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
    setShowNavigator(false);
  };

  const handleSubmitExam = () => {
    if (!sessionId || !sessionData) return;

    // Calculate results
    const correctAnswers = questions.filter(q => 
      answers[q.id] === q.correctAnswer
    ).length;
    
    const score = Math.round((correctAnswers / questions.length) * 100);
    const timeUsed = sessionData.duration * 60 - timeRemaining;

    // Store results
    const results = {
      sessionId,
      score,
      correctAnswers,
      totalQuestions: questions.length,
      timeUsed,
      accuracy: score,
      helpUsedCount: helpUsed.size,
      flaggedCount: flaggedQuestions.size,
      submittedAt: new Date().toISOString(),
      answers,
      questions
    };

    localStorage.setItem(`exam-results-${sessionId}`, JSON.stringify(results));
    
    // Mark session as completed
    const updatedSession = { ...sessionData, status: 'completed' as const };
    localStorage.setItem(`exam-session-${sessionId}`, JSON.stringify(updatedSession));

    toast({
      title: "Exam Submitted! 🎉",
      description: `Your score: ${score}% (${correctAnswers}/${questions.length})`,
    });

    navigate(`/results/${sessionId}`);
  };

  const getQuestionStatus = (question: Question) => {
    if (answers[question.id] !== undefined) return 'answered';
    if (flaggedQuestions.has(question.id)) return 'flagged';
    return 'unanswered';
  };

  const getQuestionStatusColor = (status: string) => {
    switch (status) {
      case 'answered': return 'bg-success text-success-foreground';
      case 'flagged': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  if (!sessionData || questions.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="text-lg font-medium text-muted-foreground">Loading exam...</div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Exam Header */}
      <div className="sticky top-0 z-10 bg-surface border-b border-border shadow-soft">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-foreground">
                {sessionData.type === 'all' ? 'All Subjects' : sessionData.selectedSubject} Exam
              </h1>
              {sessionData.showTimer && (
                <Badge 
                  variant={timeRemaining < 300 ? "destructive" : "outline"}
                  className="text-sm"
                >
                  <Clock className="h-3 w-3 mr-1" />
                  {formatTime(timeRemaining)}
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowNavigator(!showNavigator)}
              >
                <Grid3X3 className="h-4 w-4 mr-1" />
                Navigator
              </Button>
              
              <Button onClick={handleSubmitExam} variant="destructive" size="sm">
                Submit Exam
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span>
              Answered: {answeredCount} | Flagged: {flaggedQuestions.size}
            </span>
          </div>
          
          <Progress value={progress} className="mt-2 h-1" />
        </div>
      </div>

      <div className="flex">
        {/* Question Navigator Sidebar */}
        {showNavigator && (
          <div className="w-80 border-r border-border bg-surface p-4 h-screen overflow-y-auto">
            <h3 className="font-semibold text-foreground mb-3">Question Navigator</h3>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((question, index) => {
                const status = getQuestionStatus(question);
                return (
                  <button
                    key={question.id}
                    onClick={() => navigateToQuestion(index)}
                    className={`
                      w-10 h-10 rounded-lg text-sm font-medium transition-colors
                      ${index === currentQuestionIndex ? 'ring-2 ring-primary' : ''}
                      ${getQuestionStatusColor(status)}
                      hover:opacity-80
                    `}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
            
            <div className="mt-4 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-warning rounded"></div>
                <span>Flagged</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-muted rounded"></div>
                <span>Not Answered</span>
              </div>
            </div>
          </div>
        )}

        {/* Main Question Area */}
        <div className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            {currentQuestion && (
              <Card className="surface">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    {/* Question Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="outline">{currentQuestion.difficulty}</Badge>
                          <Badge variant="outline">{currentQuestion.subject}</Badge>
                          <Badge variant="outline">
                            <Clock className="h-3 w-3 mr-1" />
                            {currentQuestion.estimatedTime}s
                          </Badge>
                        </div>
                        
                        <h2 className="text-xl font-medium text-foreground leading-relaxed mb-4">
                          {currentQuestion.question}
                        </h2>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => useHelp(currentQuestion)}
                        >
                          <HelpCircle className="h-4 w-4 mr-1" />
                          Help
                        </Button>
                        
                        <Button
                          variant={flaggedQuestions.has(currentQuestion.id) ? "secondary" : "outline"}
                          size="sm"
                          onClick={() => toggleFlag(currentQuestion.id)}
                        >
                          <Flag className="h-4 w-4 mr-1" />
                          Flag
                        </Button>
                      </div>
                    </div>

                    {/* Options */}
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => selectAnswer(currentQuestion.id, index)}
                          className={`
                            w-full p-4 text-left rounded-lg border transition-all
                            ${answers[currentQuestion.id] === index 
                              ? 'border-primary bg-primary/10 text-primary' 
                              : 'border-border hover:border-muted-foreground hover:bg-muted/50'
                            }
                          `}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`
                              w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium mt-0.5
                              ${answers[currentQuestion.id] === index 
                                ? 'border-primary bg-primary text-primary-foreground' 
                                : 'border-muted-foreground'
                              }
                            `}>
                              {String.fromCharCode(65 + index)}
                            </div>
                            <span className="leading-relaxed">{option}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Help Used Indicator */}
                    {helpUsed.has(currentQuestion.id) && (
                      <div className="flex items-center gap-2 p-3 bg-info/10 text-info rounded-lg">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Help used for this question</span>
                      </div>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between pt-6 border-t border-border">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                        disabled={currentQuestionIndex === 0}
                      >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Previous
                      </Button>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {flaggedQuestions.has(currentQuestion.id) && (
                          <Flag className="h-4 w-4 text-warning" />
                        )}
                        {answers[currentQuestion.id] !== undefined && (
                          <CheckCircle className="h-4 w-4 text-success" />
                        )}
                        Question {currentQuestionIndex + 1} of {questions.length}
                      </div>

                      <Button
                        variant="outline"
                        onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))}
                        disabled={currentQuestionIndex === questions.length - 1}
                      >
                        Next
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Submit Warning */}
      {timeRemaining < 300 && (
        <div className="fixed bottom-4 right-4 p-4 bg-warning text-warning-foreground rounded-lg shadow-strong">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-medium">Less than 5 minutes remaining!</span>
          </div>
        </div>
      )}
    </div>
  );
}