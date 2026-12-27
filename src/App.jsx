import { HashRouter as Router } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';

import Navbar from './components/navbar.jsx';
import AnimatedRoutes from './components/animated-routes.jsx';
import ScrollToTop from './components/scroll-to-top.jsx';
import GlowBackground from './components/glow-background.jsx';
import NavigationProgress from './components/navigation-progress.jsx';
import ScrollToTopButton from './components/scroll-to-top-button.jsx';

const currentYear = new Date().getFullYear();

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <NavigationProgress />
        <div className="min-h-screen relative text-slate-800 dark:text-slate-100 transition-colors duration-300">
          {/* Immersive animated canvas backdrop */}
          <GlowBackground />

          {/* Navbar */}
          <Navbar />

          {/* Main Content Area */}
          <main className="pt-24 pb-16 min-h-screen relative z-10">
            <AnimatedRoutes />
          </main>

          {/* Floating scroll to top button with circular progress */}
          <ScrollToTopButton />

          {/* Footer */}
          <footer className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs sm:text-sm border-t border-slate-200/20 dark:border-slate-800/10 backdrop-blur-[2px] relative z-10">
            <div className="max-w-7xl mx-auto px-4">
              <p>© {currentYear} Stefano Auciello. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </Router>
    </MotionConfig>
  );
}
