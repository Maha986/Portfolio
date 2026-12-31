import React, { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import Footer from "./components/Footer";
import Cursor from "./components/motion/Cursor";
import ScrollProgress from "./components/motion/ScrollProgress";
import PageFade from "./components/motion/PageFade";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import ScrollToTop from "./components/ScrollToTop";
import "./style.css";
import "./App.css";
import Projects from "./components/Projects/Projects";

const About = lazy(() => import("./components/About/About"));

const Resume = lazy(() => import("./components/Resume/ResumeNew"));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div className="route-fallback" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageFade><Home /></PageFade>} />
          <Route path="/project" element={<Projects />} />
          <Route path="/about" element={<PageFade><About /></PageFade>} />
          <Route path="/resume" element={<PageFade><Resume /></PageFade>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <Cursor />
      <ScrollProgress />
      <div className="App" id="scroll">
        <Navbar />
        <ScrollToTop />
        <AnimatedRoutes />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
