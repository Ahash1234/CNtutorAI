import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, ChevronDown, Globe, Mail, Cloud, Video, Shield, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

const applications = [
  {
    icon: Globe,
    title: "Internet & Web",
    description: "Global connectivity and information sharing",
    color: "text-blue-500"
  },
  {
    icon: Mail,
    title: "Email Systems", 
    description: "Electronic communication protocols",
    color: "text-green-500"
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description: "Distributed computing resources", 
    color: "text-purple-500"
  },
  {
    icon: Video,
    title: "Video Streaming",
    description: "Multimedia content delivery",
    color: "text-red-500"
  },
  {
    icon: Shield,
    title: "Network Security",
    description: "Data protection and cyber security",
    color: "text-orange-500"
  },
  {
    icon: Smartphone,
    title: "Mobile Networks",
    description: "Wireless communication systems",
    color: "text-indigo-500"
  }
];

export default function ApplicationSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="glassmorphism rounded-2xl p-8 shadow-lg mb-12">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center font-poppins">
          <Lightbulb className="text-yellow-500 mr-3" />
          Applications of Computer Networks
        </h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
          className="glassmorphism hover:bg-indigo-500 hover:text-white transition-all duration-300"
          data-testid="button-expand-applications"
        >
          <ChevronDown 
            className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
          />
        </Button>
      </div>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {applications.map((app, index) => (
                <motion.div
                  key={app.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl hover:bg-white/70 dark:hover:bg-slate-700/50 transition-all duration-300"
                >
                  <app.icon className={`${app.color} text-xl mb-2`} />
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-1">{app.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{app.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
