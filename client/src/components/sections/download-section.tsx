import { motion } from "framer-motion";
import { Download, FileText, Presentation, HelpCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const downloadButtons = [
  {
    icon: FileText,
    label: "All PDFs",
    gradient: "from-red-500 to-red-600",
    testId: "button-download-all-pdfs"
  },
  {
    icon: Presentation,
    label: "All PPTs", 
    gradient: "from-orange-500 to-orange-600",
    testId: "button-download-all-ppts"
  },
  {
    icon: HelpCircle,
    label: "Question Banks",
    gradient: "from-blue-500 to-blue-600", 
    testId: "button-download-question-banks"
  },
  {
    icon: AlertTriangle,
    label: "Important Qs",
    gradient: "from-amber-500 to-amber-600",
    testId: "button-download-important-questions"
  }
];

export default function DownloadSection() {
  return (
    <div className="glassmorphism rounded-2xl p-8 shadow-lg mb-12">
      <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center font-poppins">
        <Download className="text-indigo-500 mr-3 inline" />
        Download All Resources
      </h3>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {downloadButtons.map((btn, index) => (
          <motion.div
            key={btn.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Button 
              className={`w-full bg-gradient-to-r ${btn.gradient} text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg h-14`}
              data-testid={btn.testId}
            >
              <btn.icon className="mr-2" size={18} />
              {btn.label}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
