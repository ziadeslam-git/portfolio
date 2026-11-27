import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "@/pages/Home";
import CaseStudy from "@/pages/CaseStudy";
import ProjectsIndex from "@/pages/ProjectsIndex";
import { lazy, Suspense } from "react";
const PhasePage = lazy(() => import("@/pages/PhasePages").then(module => ({ default: module.PhasePage })));
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Styleguide from "@/pages/Styleguide";
import CoverTemplate from "@/tools/covers/CoverTemplate";
import { useEffect } from "react";
import { applyRouteMeta, getRouteMeta } from "@/content/seo";
import { PageTransition } from "@/components/motion/PageTransition";
import { SectionReveals } from "@/components/motion/SectionReveals";

const queryClient = new QueryClient();

function AppRoutes() {
  const location = useLocation();
  const pathname = location.pathname;
  const tool = pathname.startsWith("/tools/cover/");
  useEffect(() => { if (!tool) applyRouteMeta(getRouteMeta(pathname)); }, [pathname, tool]);
  return <>{!tool && <Header />}{!tool && <SectionReveals/>}<PageTransition><Suspense fallback={null}><Routes location={location}>
          <Route path="/tools/cover/:slug" element={<CoverTemplate />} />
          <Route path="/" element={<Index />} />
          <Route path="/projects" element={<ProjectsIndex />} />
          <Route path="/projects/:slug" element={<CaseStudy />} />
          <Route path="/education" element={<PhasePage kind="education" />} />
          <Route path="/events" element={<PhasePage kind="events" />} />
          <Route path="/events/:slug" element={<PhasePage kind="event" />} />
          <Route path="/cv" element={<PhasePage kind="cv" />} />
          <Route path="/contact" element={<PhasePage kind="contact" />} />
          <Route path="/links" element={<PhasePage kind="links" />} />
          <Route path="/styleguide" element={<Styleguide />} />
          <Route path="*" element={<PhasePage kind="not-found" />} />
        </Routes></Suspense></PageTransition>{!tool && <Footer />}</>;
}
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter
        basename={import.meta.env.BASE_URL}
        future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
      >
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
