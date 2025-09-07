import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ChevronDown, 
  ChevronRight, 
  Search, 
  HelpCircle, 
  CheckCircle,
  XCircle,
  Clock,
  MessageCircle,
  Send,
  BookOpen,
  ArrowLeft,
  Loader2
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { studyStore } from "@/services/studyStore";
import { usageService } from "@/services/usageService";
import { generateMockQuestions } from "@/services/mockData";
import { Question } from "@/services/studyStore";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { geminiService, ChatMessage, QuestionContext } from "@/services/geminiService";

interface TreeNode {
  id: string;
  name: string;
  type: 'subject' | 'chapter' | 'topic';
  children?: TreeNode[];
  isExpanded?: boolean;
  completedTopics?: number;
  totalTopics?: number;
}

export default function StudyArea() {
  const navigate = useNavigate();
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoadingChat, setIsLoadingChat] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  // Build syllabus tree
  const buildSyllabusTree = (): TreeNode[] => {
    return Object.entries(studyStore.syllabus).map(([subject, chapters]) => ({
      id: subject,
      name: subject,
      type: 'subject' as const,
      isExpanded: expandedNodes.has(subject),
      children: Object.entries(chapters).map(([chapter, topics]) => ({
        id: `${subject}-${chapter}`,
        name: chapter,
        type: 'chapter' as const,
        isExpanded: expandedNodes.has(`${subject}-${chapter}`),
        children: topics.map((topic, index) => ({
          id: `${subject}-${chapter}-${topic}`,
          name: topic,
          type: 'topic' as const,
          totalTopics: 3, // Mock subtopics
          completedTopics: Math.floor(Math.random() * 4)
        }))
      }))
    }));
  };

  const [syllabusTree, setSyllabusTree] = useState<TreeNode[]>(buildSyllabusTree());

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
    setSyllabusTree(buildSyllabusTree());
  };

  const selectNode = (node: TreeNode) => {
    setSelectedNode(node);
    
    // Generate questions based on selected node
    if (node.type === 'subject') {
      const mockQuestions = generateMockQuestions(node.name);
      setQuestions(mockQuestions);
    } else if (node.type === 'chapter') {
      const [subject, chapter] = node.id.split('-');
      const mockQuestions = generateMockQuestions(subject, chapter);
      setQuestions(mockQuestions);
    } else if (node.type === 'topic') {
      const [subject, chapter, topic] = node.id.split('-');
      const mockQuestions = generateMockQuestions(subject, chapter, topic);
      setQuestions(mockQuestions);
    }
    
    setSelectedQuestion(null);
    setShowHelp(false);
    setChatHistory([]); // Clear chat history when switching topics/subjects
  };

  const selectAnswer = (questionId: string, optionIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    
    const question = questions.find(q => q.id === questionId);
    if (question) {
      const isCorrect = optionIndex === question.correctAnswer;
      
      // Record the answer
      studyStore.recordQuestionAnswer({
        subject: question.subject,
        chapter: question.chapter,
        topic: question.topic,
        questionId: question.id,
        isCorrect,
        timeSpent: Math.floor(Math.random() * 120) + 30,
        helpUsed: false
      });

      if (isCorrect) {
        // Auto-advance to next question
        const currentIndex = questions.findIndex(q => q.id === questionId);
        if (currentIndex < questions.length - 1) {
          setTimeout(() => {
            setSelectedQuestion(questions[currentIndex + 1]);
          }, 1000);
        }
        
        toast({
          title: "Correct! 🎉",
          description: "Well done! Moving to the next question.",
        });
      } else {
        // Show help sidebar with explanation
        setSelectedQuestion(question);
        setShowHelp(true);
      }
    }
  };

  const handleHelp = (question: Question) => {
    const canConsume = usageService.consumeQuery(question.subject);
    
    if (canConsume) {
      setSelectedQuestion(question);
      setShowHelp(true);
      setChatHistory([]); // Reset chat history for new question
      
      toast({
        title: "Help Available",
        description: `1 query consumed from ${question.subject} tokens.`,
      });
    } else {
      toast({
        title: "No tokens remaining",
        description: `Please purchase more tokens for ${question.subject}.`,
        variant: "destructive"
      });
    }
  };

  const handleNepaliTranslation = async (text: string) => {
    try {
      setIsLoadingChat(true);
      const translation = await geminiService.translateToNepali(text);
      
      toast({
        title: "Translation Complete",
        description: translation,
      });
    } catch (error) {
      console.error('Translation error:', error);
      toast({
        title: "Translation Failed",
        description: "Unable to translate to Nepali. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingChat(false);
    }
  };

  const loadNewQuestion = () => {
    if (!selectedNode) return;
    
    // Generate new questions based on selected node
    let newQuestions: Question[] = [];
    if (selectedNode.type === 'subject') {
      newQuestions = generateMockQuestions(selectedNode.name);
    } else if (selectedNode.type === 'chapter') {
      const [subject, chapter] = selectedNode.id.split('-');
      newQuestions = generateMockQuestions(subject, chapter);
    } else if (selectedNode.type === 'topic') {
      const [subject, chapter, topic] = selectedNode.id.split('-');
      newQuestions = generateMockQuestions(subject, chapter, topic);
    }
    
    setQuestions(newQuestions);
    setSelectedAnswers({});
    setSelectedQuestion(null);
    setShowHelp(false);
    setChatHistory([]); // Clear chat when loading new questions
    
    toast({
      title: "New Questions Loaded",
      description: "Fresh questions have been generated for your study session.",
    });
  };

  const sendChatMessage = async () => {
    if (!chatMessage.trim() || !selectedQuestion || isLoadingChat) return;
    
    const canConsume = usageService.consumeQuery(selectedQuestion.subject);
    
    if (!canConsume) {
      toast({
        title: "No tokens remaining",
        description: `Please purchase more tokens for ${selectedQuestion.subject}.`,
        variant: "destructive"
      });
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: chatMessage,
      timestamp: Date.now()
    };

    setChatHistory(prev => [...prev, userMessage]);
    setChatMessage("");
    setIsLoadingChat(true);

    try {
      const questionContext: QuestionContext = {
        subject: selectedQuestion.subject,
        chapter: selectedQuestion.chapter,
        topic: selectedQuestion.topic,
        question: selectedQuestion.question,
        options: selectedQuestion.options,
        correctAnswer: selectedQuestion.correctAnswer,
        explanation: selectedQuestion.explanation,
        difficulty: selectedQuestion.difficulty
      };

      const response = await geminiService.sendMessage(
        userMessage.content,
        questionContext,
        chatHistory
      );

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: Date.now()
      };

      setChatHistory(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      toast({
        title: "Error",
        description: "Failed to get response from AI tutor. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingChat(false);
    }
  };

  const renderTreeNode = (node: TreeNode, level = 0) => (
    <div key={node.id} className="select-none">
      <div
        className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer hover:bg-surface-secondary transition-colors ${
          selectedNode?.id === node.id ? 'bg-primary/10 border border-primary/20' : ''
        }`}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => selectNode(node)}
      >
        {node.children && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleNode(node.id);
            }}
            className="p-1 hover:bg-muted rounded"
          >
            {node.isExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
          </button>
        )}
        
        <span className="text-sm font-medium text-foreground flex-1">
          {node.name}
        </span>
        
        {node.type === 'topic' && (
          <Badge variant="outline" className="text-xs">
            {node.completedTopics}/{node.totalTopics}
          </Badge>
        )}
      </div>
      
      {node.isExpanded && node.children && (
        <div>
          {node.children.map(child => renderTreeNode(child, level + 1))}
        </div>
      )}
    </div>
  );

  const getAnswerButtonClass = (question: Question, optionIndex: number) => {
    const selectedAnswer = selectedAnswers[question.id];
    
    if (selectedAnswer === undefined) {
      return "justify-start text-left hover:bg-muted/50";
    }
    
    if (optionIndex === question.correctAnswer) {
      return "justify-start text-left bg-success/20 text-success border-success";
    }
    
    if (optionIndex === selectedAnswer && selectedAnswer !== question.correctAnswer) {
      return "justify-start text-left bg-error/20 text-error border-error";
    }
    
    return "justify-start text-left opacity-60";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header with Back Button */}
      <header className="h-16 border-b border-border bg-surface px-6 flex items-center shadow-soft">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <div className="h-6 w-px bg-border" />
          <h1 className="text-xl font-semibold text-foreground">Study Area</h1>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left Syllabus Sidebar - Fixed Position */}
        <div className="w-80 border-r border-border bg-surface flex flex-col">
          <div className="p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground mb-3">Syllabus</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {syllabusTree.map(node => renderTreeNode(node))}
            </div>
          </div>
        </div>

      {/* Center Question Area */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-3xl mx-auto space-y-6">
          {selectedNode ? (
            <>
              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      {selectedNode.name}
                    </h2>
                    <p className="text-muted-foreground">
                      {selectedNode.type === 'subject' && 'Complete subject questions'}
                      {selectedNode.type === 'chapter' && 'Chapter-specific questions'}
                      {selectedNode.type === 'topic' && 'Topic-focused questions'}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={loadNewQuestion}
                    className="flex items-center gap-2"
                  >
                    <BookOpen className="h-4 w-4" />
                    New Questions
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                {questions.map((question, index) => (
                  <Card key={question.id} className="surface">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-lg font-medium text-foreground leading-relaxed">
                            {index + 1}. {question.question}
                          </CardTitle>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <Badge variant="outline">{question.difficulty}</Badge>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{question.estimatedTime}s</span>
                            </div>
                            <span>{question.chapter} • {question.topic}</span>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleHelp(question)}
                          className="shrink-0"
                        >
                          <HelpCircle className="h-4 w-4 mr-1" />
                          Help
                        </Button>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-2">
                        {question.options.map((option, optionIndex) => (
                          <Button
                            key={optionIndex}
                            variant="outline"
                            className={`w-full h-auto p-4 ${getAnswerButtonClass(question, optionIndex)}`}
                            onClick={() => selectAnswer(question.id, optionIndex)}
                            disabled={selectedAnswers[question.id] !== undefined}
                          >
                            <div className="flex items-start gap-3 w-full">
                              <span className="text-sm font-medium mt-0.5 shrink-0">
                                {String.fromCharCode(65 + optionIndex)}.
                              </span>
                              <span className="text-sm leading-relaxed text-left">
                                {option}
                              </span>
                              {selectedAnswers[question.id] !== undefined && optionIndex === question.correctAnswer && (
                                <CheckCircle className="h-4 w-4 ml-auto mt-0.5 shrink-0" />
                              )}
                              {selectedAnswers[question.id] === optionIndex && optionIndex !== question.correctAnswer && (
                                <XCircle className="h-4 w-4 ml-auto mt-0.5 shrink-0" />
                              )}
                            </div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Select a Topic to Start Studying
              </h3>
              <p className="text-muted-foreground">
                Choose a subject, chapter, or topic from the sidebar to view questions.
              </p>
            </div>
          )}
        </div>
      </div>

        {/* Right Help/Chat Sidebar - Fixed Position */}
        <div className={`border-l border-border bg-surface transition-all duration-300 flex flex-col ${
          showHelp ? 'w-96' : 'w-0 overflow-hidden'
        }`}>
          {showHelp && selectedQuestion && (
            <>
              {/* Explanation Section - Compact */}
              <div className="p-3 border-b border-border">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-foreground">Explanation</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-7"
                    onClick={() => handleNepaliTranslation(selectedQuestion.explanation)}
                    disabled={isLoadingChat}
                  >
                    {isLoadingChat ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : '🇳🇵 '}
                    Nepali
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {selectedQuestion.explanation}
                </p>
              </div>
              
              {/* Solution Steps - More Compact */}
              <div className="p-3 border-b border-border">
                <h4 className="text-sm font-medium text-foreground mb-2">Solution Steps</h4>
                <ol className="space-y-1.5">
                  {selectedQuestion.solutionSteps.map((step, index) => (
                    <li key={index} className="text-xs text-muted-foreground flex gap-2">
                      <span className="bg-primary/10 text-primary rounded-full w-4 h-4 flex items-center justify-center text-xs font-medium shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              
              {/* Chat Section - Flexible Height */}
              <div className="flex-1 flex flex-col p-3">
                <div className="flex items-center gap-2 mb-2">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Chat with AI Tutor</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  Ask questions about: {selectedQuestion.subject} • {selectedQuestion.topic}
                </p>
                
                {/* Chat History - Flexible Height */}
                <div className="flex-1 mb-3">
                  {chatHistory.length > 0 && (
                    <div className="h-full overflow-y-auto space-y-2 pr-2">
                      {chatHistory.map((message) => (
                        <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} group`}>
                          <div className={`max-w-[90%] rounded-lg px-3 py-2 text-xs ${
                            message.role === 'user' 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-muted text-foreground'
                          }`}>
                            <div className="leading-relaxed">{message.content}</div>
                            <div className={`text-xs mt-1 opacity-70`}>
                              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>
                      ))}
                      {isLoadingChat && (
                        <div className="flex justify-start">
                          <div className="bg-muted text-foreground rounded-lg px-3 py-2 text-xs">
                            <div className="flex items-center gap-2">
                              <Loader2 className="h-3 w-3 animate-spin" />
                              <span>AI is thinking...</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                {/* ChatGPT-style Input - Fixed at Bottom */}
                <div className="relative">
                  <div className="flex items-end gap-2 p-2 border border-border rounded-xl bg-background/50 focus-within:border-primary/50 transition-colors">
                    <textarea
                      placeholder="Message AI Tutor..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          sendChatMessage();
                        }
                      }}
                      className="flex-1 bg-transparent border-0 outline-none resize-none text-xs placeholder:text-muted-foreground max-h-20 min-h-[18px]"
                      rows={1}
                      style={{
                        height: 'auto',
                        minHeight: '18px'
                      }}
                      onInput={(e) => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto';
                        target.style.height = `${Math.min(target.scrollHeight, 80)}px`;
                      }}
                    />
                    <Button 
                      size="sm"
                      onClick={sendChatMessage}
                      disabled={!chatMessage.trim() || isLoadingChat}
                      className="shrink-0 h-7 w-7 p-0 rounded-lg"
                    >
                      {isLoadingChat ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Send className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 text-center">
                    Enter to send • Shift+Enter for new line
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}