import { Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import SectionPage from "./pages/SectionPage";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <main id="contenu">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<SectionPage />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
