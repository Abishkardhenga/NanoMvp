import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { 
  Clock, 
  Target, 
  BookOpen, 
  PenTool,
  Play,
  Settings,
  Info
} from "lucide-react";
import { studyStore } from "@/services/studyStore";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface ExamConfig {
  type: 'unit' | 'subject' | 'all';
  selectedSubject?: string;
  selectedChapters: string[];
  questionCount: number;
  duration: number;
  shuffleQuestions: boolean;
  showTimer: boolean;
}

export default function ExamLauncher() {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [examConfig, setExamConfig] = useState<ExamConfig>({
    type: 'subject',
    selectedSubject: '',
    selectedChapters: [],
    questionCount: 50,
    duration: 60, // minutes
    shuffleQuestions: true,
    showTimer: true
  });

  const subjects = Object.keys(studyStore.syllabus);
  
  const getAvailableChapters = () => {
    if (!examConfig.selectedSubject) return [];
    return Object.keys(studyStore.syllabus[examConfig.selectedSubject] || {});
  };

  const handleChapterToggle = (chapter: string) => {
    setExamConfig(prev => ({
      ...prev,
      selectedChapters: prev.selectedChapters.includes(chapter)
        ? prev.selectedChapters.filter(c => c !== chapter)
        : [...prev.selectedChapters, chapter]
    }));
  };

  const selectAllChapters = () => {
    setExamConfig(prev => ({
      ...prev,
      selectedChapters: getAvailableChapters()
    }));
  };

  const clearAllChapters = () => {
    setExamConfig(prev => ({
      ...prev,
      selectedChapters: []
    }));
  };

  const startExam = () => {
    // Validate configuration
    if (examConfig.type !== 'all' && !examConfig.selectedSubject) {
      toast({
        title: "Configuration Error",
        description: "Please select a subject for the exam.",
        variant: "destructive"
      });
      return;
    }

    if (examConfig.type === 'unit' && examConfig.selectedChapters.length === 0) {
      toast({
        title: "Configuration Error", 
        description: "Please select at least one chapter for the unit exam.",
        variant: "destructive"
      });
      return;
    }

    // Create exam session
    const sessionId = Date.now().toString();
    
    // Store exam configuration in localStorage
    localStorage.setItem(`exam-session-${sessionId}`, JSON.stringify({
      ...examConfig,
      startTime: new Date().toISOString(),
      status: 'active'
    }));

    toast({
      title: "Exam Started! 📝",
      description: `Your ${examConfig.questionCount}-question exam has begun.`,
    });

    navigate(`/exam/session/${sessionId}`);
  };

  const calculateEstimatedTime = () => {
    return Math.round(examConfig.questionCount * 1.2); // 1.2 minutes per question
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Launch Your Exam
        </h1>
        <p className="text-muted-foreground">
          Configure your exam settings and start your assessment
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Exam Type */}
          <Card className="surface">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Exam Type
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant={examConfig.type === 'unit' ? 'default' : 'outline'}
                  onClick={() => setExamConfig(prev => ({ ...prev, type: 'unit', selectedChapters: [] }))}
                  className="h-auto p-4 flex flex-col items-center gap-2"
                >
                  <BookOpen className="h-6 w-6" />
                  <div className="text-center">
                    <div className="font-medium">Unit Exam</div>
                    <div className="text-xs opacity-80">Specific chapters</div>
                  </div>
                </Button>

                <Button
                  variant={examConfig.type === 'subject' ? 'default' : 'outline'}
                  onClick={() => setExamConfig(prev => ({ ...prev, type: 'subject', selectedChapters: [] }))}
                  className="h-auto p-4 flex flex-col items-center gap-2"
                >
                  <PenTool className="h-6 w-6" />
                  <div className="text-center">
                    <div className="font-medium">Subject Exam</div>
                    <div className="text-xs opacity-80">Complete subject</div>
                  </div>
                </Button>

                <Button
                  variant={examConfig.type === 'all' ? 'default' : 'outline'}
                  onClick={() => setExamConfig(prev => ({ ...prev, type: 'all', selectedSubject: '', selectedChapters: [] }))}
                  className="h-auto p-4 flex flex-col items-center gap-2"
                >
                  <Target className="h-6 w-6" />
                  <div className="text-center">
                    <div className="font-medium">All Subjects</div>
                    <div className="text-xs opacity-80">Comprehensive exam</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Subject Selection */}
          {examConfig.type !== 'all' && (
            <Card className="surface">
              <CardHeader>
                <CardTitle>Select Subject</CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={examConfig.selectedSubject}
                  onValueChange={(value) => setExamConfig(prev => ({ 
                    ...prev, 
                    selectedSubject: value,
                    selectedChapters: []
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map(subject => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          {/* Chapter Selection for Unit Exam */}
          {examConfig.type === 'unit' && examConfig.selectedSubject && (
            <Card className="surface">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Select Chapters</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={selectAllChapters}>
                      Select All
                    </Button>
                    <Button variant="outline" size="sm" onClick={clearAllChapters}>
                      Clear All
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {getAvailableChapters().map(chapter => (
                    <div key={chapter} className="flex items-center space-x-2">
                      <Checkbox
                        id={chapter}
                        checked={examConfig.selectedChapters.includes(chapter)}
                        onCheckedChange={() => handleChapterToggle(chapter)}
                      />
                      <Label htmlFor={chapter} className="text-sm font-medium cursor-pointer">
                        {chapter}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Exam Settings */}
          <Card className="surface">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                Exam Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="questionCount">Number of Questions</Label>
                  <Input
                    id="questionCount"
                    type="number"
                    min="10"
                    max="100"
                    value={examConfig.questionCount}
                    onChange={(e) => setExamConfig(prev => ({ 
                      ...prev, 
                      questionCount: parseInt(e.target.value) || 50 
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="15"
                    max="180"
                    value={examConfig.duration}
                    onChange={(e) => setExamConfig(prev => ({ 
                      ...prev, 
                      duration: parseInt(e.target.value) || 60 
                    }))}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="shuffleQuestions"
                    checked={examConfig.shuffleQuestions}
                    onCheckedChange={(checked) => setExamConfig(prev => ({ 
                      ...prev, 
                      shuffleQuestions: !!checked 
                    }))}
                  />
                  <Label htmlFor="shuffleQuestions" className="text-sm font-medium cursor-pointer">
                    Shuffle questions randomly
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="showTimer"
                    checked={examConfig.showTimer}
                    onCheckedChange={(checked) => setExamConfig(prev => ({ 
                      ...prev, 
                      showTimer: !!checked 
                    }))}
                  />
                  <Label htmlFor="showTimer" className="text-sm font-medium cursor-pointer">
                    Show countdown timer
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary & Start */}
        <div className="space-y-6">
          <Card className="surface">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                Exam Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <Badge variant="outline">
                    {examConfig.type === 'unit' ? 'Unit Exam' : 
                     examConfig.type === 'subject' ? 'Subject Exam' : 'All Subjects'}
                  </Badge>
                </div>

                {examConfig.selectedSubject && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subject:</span>
                    <span className="font-medium">{examConfig.selectedSubject}</span>
                  </div>
                )}

                {examConfig.selectedChapters.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Chapters:</span>
                    <span className="font-medium">{examConfig.selectedChapters.length}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Questions:</span>
                  <span className="font-medium">{examConfig.questionCount}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{examConfig.duration} min</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated:</span>
                  <span className="font-medium">{calculateEstimatedTime()} min</span>
                </div>
              </div>

              <Separator />

              <Button 
                onClick={startExam}
                className="w-full h-12 text-lg font-medium"
                size="lg"
              >
                <Play className="h-5 w-5 mr-2" />
                Start Exam
              </Button>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="surface">
            <CardHeader>
              <CardTitle className="text-lg">Exam Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Read each question carefully before answering</p>
              <p>• Manage your time effectively across all questions</p>
              <p>• Use the help feature sparingly to conserve tokens</p>
              <p>• Review your answers before submitting</p>
              <p>• Stay calm and focused throughout the exam</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}