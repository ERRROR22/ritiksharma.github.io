import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { APP_ROUTES } from "@/data/siteRoutes";

const Index = lazy(() => import("./pages/Index"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Accessibility = lazy(() => import("./pages/Accessibility"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const Admin = lazy(() => import("./pages/Admin"));
const NowPage = lazy(() => import("./pages/NowPage"));
const GitHubStats = lazy(() => import("./pages/GitHubStats"));
const RoadmapPage = lazy(() => import("./pages/RoadmapPage"));
const GitHubTaskTracker = lazy(() => import("./pages/GitHubTaskTracker"));
const NewsVerifyCaseStudy = lazy(() => import("./pages/NewsVerifyCaseStudy"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Routes>
              <Route path={APP_ROUTES.home} element={<Index />} />
              <Route path={APP_ROUTES.blog} element={<BlogPost />} />
              <Route path={APP_ROUTES.accessibility} element={<Accessibility />} />
              <Route path={APP_ROUTES.contact} element={<ContactPage />} />
              <Route path={APP_ROUTES.admin} element={<Admin />} />
              <Route path={APP_ROUTES.now} element={<NowPage />} />
              <Route path={APP_ROUTES.github} element={<GitHubStats />} />
              <Route path={APP_ROUTES.githubTasks} element={<GitHubTaskTracker />} />
              <Route path={APP_ROUTES.newsVerify} element={<NewsVerifyCaseStudy />} />
              <Route path={APP_ROUTES.roadmap} element={<RoadmapPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
