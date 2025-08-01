import { motion } from "framer-motion";
import Navigation from "@/components/navigation";
import HeroHeader from "@/components/sections/hero-header";
import InfoCards from "@/components/sections/info-cards";
import ApplicationSection from "@/components/sections/application-section";
import UnitsGrid from "@/components/sections/units-grid";
import DownloadSection from "@/components/sections/download-section";
import FeedbackSection from "@/components/sections/feedback-section";
import AIChatbot from "@/components/ai-chatbot";
import BackToTop from "@/components/back-to-top";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 transition-all duration-300">
      <Navigation />
      <main>
        <HeroHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <InfoCards />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ApplicationSection />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <UnitsGrid />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <DownloadSection />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <FeedbackSection />
          </motion.div>
        </div>
      </main>
      
      <AIChatbot />
      <BackToTop />
    </div>
  );
}
