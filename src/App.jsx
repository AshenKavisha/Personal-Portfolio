
import { useEffect } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Layout Components
import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";

// Homepage Sections
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Certifications } from "@/sections/Certifications";
import { Skills } from "@/sections/Skills";
import { Achievements } from "@/sections/Achievements";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";

// Individual Pages
import { AllProjects } from "@/sections/AllProjects";
import { AllCertifications } from "@/sections/AllCertifications";
import { ProjectDetails } from "@/sections/ProjectDetails";
import { SideQuests } from "@/sections/SideQuests";


// ==========================================
// SCROLL MANAGER
// ==========================================

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {

    // Scroll to the top when navigating to another page
    if (!hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });

      return;
    }

    // Scroll to a specific section
    const timer = setTimeout(() => {
      const sectionId = hash.slice(1);

      const section = document.getElementById(sectionId);

      if (section) {
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        section.scrollIntoView({
          behavior: reducedMotion ? "instant" : "smooth",
          block: "start",
        });
      }
    }, 50);

    return () => clearTimeout(timer);

  }, [pathname, hash]);

  return null;
};


// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {
  return (
    <Router>

      <ScrollManager />

      <div className="min-h-screen overflow-x-hidden">

        {/* Navigation */}
        <Navbar />

        {/* Main Page Content */}
        <main>

          <Routes>

            {/* Homepage */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <Projects />
                  <Experience />
                  <Certifications />
                  <Skills />
                  <Achievements />
                  <SideQuests />
                  <Testimonials />
                  <Contact />
                </>
              }
            />

            {/* Complete Project Portfolio */}
            <Route
              path="/all-projects"
              element={<AllProjects />}
            />

            {/* Complete Certifications Page */}
            <Route
              path="/all-certifications"
              element={<AllCertifications />}
            />

            {/* Dynamic Project Details Page */}
            <Route
              path="/projects/:slug"
              element={<ProjectDetails />}
            />

            {/* Invalid URL Redirect */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

        </main>

        {/* Footer */}
        <Footer />

      </div>

    </Router>
  );
}

export default App;
