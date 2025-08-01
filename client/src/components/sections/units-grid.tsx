import { motion } from "framer-motion";
import { FileText, Presentation, HelpCircle, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

const units = [
  {
    number: "I",
    title: "Introduction to Networks",
    gradient: "from-indigo-500 to-purple-600"
  },
  {
    number: "II", 
    title: "Physical Layer",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    number: "III",
    title: "Data Link Layer", 
    gradient: "from-green-500 to-teal-600"
  },
  {
    number: "IV",
    title: "Network Layer",
    gradient: "from-yellow-500 to-red-600"
  },
  {
    number: "V",
    title: "Transport & Application Layer",
    gradient: "from-pink-500 to-rose-600"
  }
];

export default function UnitsGrid() {
  const handleAskAI = () => {
    // This will trigger the chatbot to open
    const chatToggle = document.getElementById('chat-toggle');
    if (chatToggle) {
      chatToggle.click();
    }
  };

  return (
    <div className="mb-12">
      <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-8 text-center font-poppins">
        Course Units
      </h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {units.map((unit, index) => (
          <motion.div
            key={unit.number}
            className="glassmorphism rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="text-center mb-6">
              <motion.div 
                className={`w-16 h-16 bg-gradient-to-r ${unit.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-white text-2xl font-bold">{unit.number}</span>
              </motion.div>
              <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-2 font-poppins">
                Unit {unit.number}
              </h4>
              <p className="text-slate-600 dark:text-slate-300 text-sm">{unit.title}</p>
            </div>
            
            <div className="space-y-3 mb-6">
              <Button 
                variant="outline"
                className="w-full bg-red-500/10 border-red-200 dark:border-red-800 hover:bg-red-500 hover:text-white transition-all duration-300"
                data-testid={`button-download-pdf-unit-${unit.number}`}
              >
                <FileText className="text-red-500 mr-2" size={16} />
                Download PDF
              </Button>
              
              <Button 
                variant="outline"
                className="w-full bg-orange-500/10 border-orange-200 dark:border-orange-800 hover:bg-orange-500 hover:text-white transition-all duration-300"
                data-testid={`button-download-ppt-unit-${unit.number}`}
              >
                <Presentation className="text-orange-500 mr-2" size={16} />
                Download PPT
              </Button>
              
              <Button 
                variant="outline"
                className="w-full bg-blue-500/10 border-blue-200 dark:border-blue-800 hover:bg-blue-500 hover:text-white transition-all duration-300"
                data-testid={`button-question-bank-unit-${unit.number}`}
              >
                <HelpCircle className="text-blue-500 mr-2" size={16} />
                Question Bank
              </Button>
            </div>
            
            <Button 
              onClick={handleAskAI}
              className="w-full gradient-secondary text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
              data-testid={`button-ask-ai-unit-${unit.number}`}
            >
              <Bot className="mr-2" size={16} />
              Ask AI Tutor
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
