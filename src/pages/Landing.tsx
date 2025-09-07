import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Clock, 
  MessageCircle, 
  Star, 
  Users, 
  BookOpen,
  Zap,
  Globe,
  ArrowRight,
  Target
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  const features = [
    {
      icon: Globe,
      title: "Learn from Anywhere",
      description: "Access your study materials 24/7 from any device"
    },
    {
      icon: MessageCircle,
      title: "AI Tutor Available 24/7",
      description: "Get instant help and explanations whenever you need them"
    },
    {
      icon: Zap,
      title: "Ask Questions Without Hesitation",
      description: "No judgment, just learning. Ask anything, anytime"
    },
    {
      icon: Target,
      title: "Targeted Practice",
      description: "Focus on weak areas with personalized recommendations"
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Kathmandu",
      text: "I improved my rank from 2000 to 150 using this platform!",
      rating: 5
    },
    {
      name: "Priya Sharma", 
      location: "Pokhara",
      text: "The AI tutor helped me understand concepts I struggled with for months.",
      rating: 5
    },
    {
      name: "Aarav Thapa",
      location: "Lalitpur", 
      text: "Best investment for entrance exam prep. Worth every rupee!",
      rating: 5
    }
  ];

  const paymentMethods = [
    { name: "eSewa", logo: "💰" },
    { name: "Khalti", logo: "🏦" },
    { name: "Mobile Banking", logo: "📱" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-surface">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">ExamPrep Pro</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/pricing" className="text-muted-foreground hover:text-foreground">Pricing</Link>
            <Link to="/dashboard">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-4">
            🎯 Engineering Entrance Exam Prep
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Master Engineering Entrance
            <span className="text-primary block">for Just NPR 2,000</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Why pay NPR 25,000 for coaching? Get personalized AI tutoring, 
            unlimited practice, and 24/7 support at a fraction of the cost.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/dashboard">
              <Button size="lg" className="text-lg px-8 py-6">
                Start Learning Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                View Pricing
              </Button>
            </Link>
          </div>

          {/* Payment Methods */}
          <div className="flex justify-center items-center gap-6 mb-8">
            <span className="text-sm text-muted-foreground">Pay with:</span>
            {paymentMethods.map((method) => (
              <div key={method.name} className="flex items-center gap-2 bg-surface-secondary rounded-lg px-4 py-2">
                <span className="text-2xl">{method.logo}</span>
                <span className="text-sm font-medium">{method.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Why Choose ExamPrep Pro?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Advanced AI technology meets affordable pricing for the ultimate exam preparation experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="surface text-center h-full">
              <CardHeader>
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Traditional Coaching vs ExamPrep Pro
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Traditional Coaching */}
            <Card className="surface">
              <CardHeader>
                <CardTitle className="text-center text-destructive">Traditional Coaching</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-destructive">
                  <div className="w-6 h-6 border-2 border-destructive rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  </div>
                  <span>NPR 25,000+ fees</span>
                </div>
                <div className="flex items-center gap-3 text-destructive">
                  <div className="w-6 h-6 border-2 border-destructive rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  </div>
                  <span>Fixed schedule</span>
                </div>
                <div className="flex items-center gap-3 text-destructive">
                  <div className="w-6 h-6 border-2 border-destructive rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  </div>
                  <span>Limited doubt sessions</span>
                </div>
                <div className="flex items-center gap-3 text-destructive">
                  <div className="w-6 h-6 border-2 border-destructive rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  </div>
                  <span>Travel required</span>
                </div>
              </CardContent>
            </Card>

            {/* ExamPrep Pro */}
            <Card className="surface border-primary">
              <CardHeader>
                <CardTitle className="text-center text-primary">ExamPrep Pro</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-success">
                  <CheckCircle className="w-6 h-6 text-success" />
                  <span>Only NPR 2,000</span>
                </div>
                <div className="flex items-center gap-3 text-success">
                  <CheckCircle className="w-6 h-6 text-success" />
                  <span>Learn anytime, anywhere</span>
                </div>
                <div className="flex items-center gap-3 text-success">
                  <CheckCircle className="w-6 h-6 text-success" />
                  <span>Unlimited AI tutoring</span>
                </div>
                <div className="flex items-center gap-3 text-success">
                  <CheckCircle className="w-6 h-6 text-success" />
                  <span>Study from home</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16 bg-surface-secondary/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Success Stories
          </h2>
          <p className="text-muted-foreground">Real students, real results</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="surface">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-foreground mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Start Your Success Journey?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of students who are already preparing smarter, not harder.
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="text-lg px-8 py-6">
              Get Started for NPR 2,000 <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-surface-secondary py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">ExamPrep Pro</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 ExamPrep Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}