import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import StudyArea from "./pages/StudyArea";
import Landing from "./pages/Landing";
import Pricing from "./pages/Pricing";
import Analytics from "./pages/Analytics";
import ExamLauncher from "./pages/ExamLauncher";
import ExamSession from "./pages/ExamSession";
import ExamResults from "./pages/ExamResults";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* StudyArea has its own layout without sidebar */}
          <Route path="/study" element={<StudyArea />} />
          {/* Landing page */}
          <Route path="/landing" element={<Landing />} />
          
          {/* All other routes use the Layout with sidebar */}
          <Route path="/*" element={
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/exam" element={<ExamLauncher />} />
                <Route path="/exam/session/:sessionId" element={<ExamSession />} />
                <Route path="/results/:sessionId" element={<ExamResults />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          } />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;