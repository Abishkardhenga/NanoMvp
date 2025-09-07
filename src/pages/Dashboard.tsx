import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  BookOpen, 
  Clock, 
  Target, 
  TrendingUp,
  Trophy,
  Zap,
  Calendar
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from "recharts";
import { studyStore } from "@/services/studyStore";
import { usageService } from "@/services/usageService";
import { useEffect, useState } from "react";

// Mock data for charts
const timeSpentData = [
  { day: 'Mon', minutes: 120 },
  { day: 'Tue', minutes: 95 },
  { day: 'Wed', minutes: 140 },
  { day: 'Thu', minutes: 110 },
  { day: 'Fri', minutes: 85 },
  { day: 'Sat', minutes: 160 },
  { day: 'Sun', minutes: 135 }
];

const rightWrongData = [
  { name: 'Correct', value: 342, color: 'hsl(var(--success))' },
  { name: 'Incorrect', value: 158, color: 'hsl(var(--error))' }
];

const subjectProgressData = [
  { subject: 'Math', attempted: 245, accuracy: 87, remaining: 155 },
  { subject: 'Physics', attempted: 189, accuracy: 82, remaining: 211 },
  { subject: 'Chemistry', attempted: 167, accuracy: 79, remaining: 233 },
  { subject: 'Biology', attempted: 203, accuracy: 85, remaining: 197 },
  { subject: 'English', attempted: 134, accuracy: 91, remaining: 266 }
];

export default function Dashboard() {
  const [studyStats, setStudyStats] = useState({
    totalQuestions: 0,
    accuracy: 0,
    avgTimePerQuestion: 0,
    streak: 0,
    totalSessions: 0,
    totalTimeSpent: 0
  });
  
  const [weakChapters, setWeakChapters] = useState([]);
  const [chapterProgress, setChapterProgress] = useState([]);
  
  useEffect(() => {
    setStudyStats(studyStore.getStudyStats());
    setWeakChapters(studyStore.getWeakChapters());
    setChapterProgress(studyStore.getChapterProgress());
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Questions
            </CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {studyStats.totalQuestions.toLocaleString()}
            </div>
            <p className="text-xs text-success mt-1">
              +23 from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Accuracy Rate
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {studyStats.accuracy}%
            </div>
            <p className="text-xs text-success mt-1">
              +2.1% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Time/Question
            </CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(studyStats.avgTimePerQuestion)}s
            </div>
            <p className="text-xs text-warning mt-1">
              -5s improvement
            </p>
          </CardContent>
        </Card>

        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Study Streak
            </CardTitle>
            <Trophy className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {studyStats.streak} days
            </div>
            <p className="text-xs text-primary mt-1">
              Keep it up! 🔥
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time Spent Chart */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Time Spent This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={timeSpentData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="minutes" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary))" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Right:Wrong Ratio */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-success" />
              Right:Wrong Ratio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={rightWrongData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {rightWrongData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Syllabus Progress & Weak Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject-wise Progress */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Subject Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjectProgressData.map((subject) => (
              <div key={subject.subject} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">
                    {subject.subject}
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {subject.accuracy}%
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {subject.attempted}/{subject.attempted + subject.remaining}
                    </span>
                  </div>
                </div>
                <Progress 
                  value={(subject.attempted / (subject.attempted + subject.remaining)) * 100} 
                  className="h-2" 
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Weak Chapters */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-warning" />
              Areas for Improvement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {weakChapters.length > 0 ? (
              weakChapters.map((chapter: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-surface-secondary rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {chapter.subject} - {chapter.chapter}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {chapter.completedTopics}/{chapter.totalTopics} topics completed
                    </p>
                  </div>
                  <Badge 
                    variant={chapter.accuracy < 60 ? "destructive" : "secondary"}
                    className="text-xs"
                  >
                    {chapter.accuracy}%
                  </Badge>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Trophy className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No weak areas found!</p>
                <p className="text-xs">Keep up the excellent work.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}