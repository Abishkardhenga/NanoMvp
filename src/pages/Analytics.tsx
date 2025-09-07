import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  TrendingUp, 
  Trophy, 
  Calendar,
  Zap,
  Target,
  Users,
  BarChart3
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie
} from "recharts";
import { generateMockAnalytics } from "@/services/mockData";
import { usageService } from "@/services/usageService";
import { useEffect, useState } from "react";

export default function Analytics() {
  const [analyticsData, setAnalyticsData] = useState(generateMockAnalytics());
  const [tokenStats, setTokenStats] = useState({ totalQueriesRemaining: 0, subjects: [] });

  useEffect(() => {
    const stats = usageService.getUsageStats();
    setTokenStats(stats);
  }, []);

  // Create heatmap data for study hours
  const heatmapData = Array.from({ length: 7 }, (_, dayIndex) =>
    Array.from({ length: 24 }, (_, hourIndex) => ({
      day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][dayIndex],
      hour: hourIndex,
      sessions: Math.floor(Math.random() * 5),
      dayIndex,
      hourIndex
    }))
  ).flat();

  const getHeatmapColor = (sessions: number) => {
    if (sessions === 0) return 'bg-muted/30';
    if (sessions === 1) return 'bg-primary/20';
    if (sessions === 2) return 'bg-primary/40';
    if (sessions === 3) return 'bg-primary/60';
    return 'bg-primary';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Study Time
            </CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">47.2h</div>
            <p className="text-xs text-success mt-1">+8.2h this week</p>
          </CardContent>
        </Card>

        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Questions/Hour
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">23.4</div>
            <p className="text-xs text-success mt-1">+12% improvement</p>
          </CardContent>
        </Card>

        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Rank
            </CardTitle>
            <Trophy className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">#142</div>
            <p className="text-xs text-success mt-1">↑ 8 positions</p>
          </CardContent>
        </Card>

        <Card className="surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tokens Remaining
            </CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {tokenStats.totalQueriesRemaining.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Across all subjects</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Time Heatmap */}
        <Card className="surface lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Study Time Heatmap
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              When you study most effectively (darker = more sessions)
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {/* Hours labels */}
              <div className="flex gap-1 text-xs text-muted-foreground">
                <div className="w-10"></div>
                {Array.from({ length: 24 }, (_, i) => (
                  <div key={i} className="w-4 text-center flex-shrink-0">
                    {i % 6 === 0 ? i : ''}
                  </div>
                ))}
              </div>
              
              {/* Heatmap grid */}
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dayIndex) => (
                <div key={day} className="flex gap-1 items-center">
                  <div className="text-xs text-muted-foreground w-10 flex-shrink-0">{day}</div>
                  {Array.from({ length: 24 }, (_, hourIndex) => {
                    const sessions = heatmapData.find(d => d.dayIndex === dayIndex && d.hourIndex === hourIndex)?.sessions || 0;
                    return (
                      <div
                        key={hourIndex}
                        className={`h-4 w-4 rounded-sm flex-shrink-0 ${getHeatmapColor(sessions)}`}
                        title={`${day} ${hourIndex}:00 - ${sessions} sessions`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Study Pace Trend */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-success" />
              Questions per Hour
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={analyticsData.questionsPerHour}>
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="questions" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tokens by Subject */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Token Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tokenStats.subjects.map((subject: any) => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">
                      {subject.subject}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {subject.queriesRemaining.toLocaleString()}
                    </Badge>
                  </div>
                  <div className="w-full bg-muted/30 rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{
                        width: `${(subject.queriesRemaining / subject.totalQueries) * 100}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboard & Recent Tests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leaderboard */}
        <Card className="surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-warning" />
              Leaderboard
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Top performers this month
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analyticsData.leaderboard.map((user, index) => (
                <div
                  key={user.rank}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    user.name === 'You' 
                      ? 'bg-primary/10 border border-primary/20' 
                      : 'bg-surface-secondary'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      user.rank === 1 ? 'bg-warning text-warning-foreground' :
                      user.rank === 2 ? 'bg-muted text-muted-foreground' :
                      user.rank === 3 ? 'bg-warning/60 text-warning-foreground' :
                      'bg-muted/50 text-muted-foreground'
                    }`}>
                      {user.rank}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.accuracy}% accuracy
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{user.score}</p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Test Results */}
        <Card className="surface">
          <CardHeader>
            <CardTitle>Recent Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analyticsData.recentTests.map((test, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-surface-secondary rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{test.subject}</p>
                    <p className="text-xs text-muted-foreground">{test.date}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={test.accuracy >= 80 ? "default" : test.accuracy >= 60 ? "secondary" : "destructive"}
                        className="text-xs"
                      >
                        {test.accuracy}%
                      </Badge>
                      <span className="text-xs text-muted-foreground">#{test.rank}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{test.timeUsed}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}