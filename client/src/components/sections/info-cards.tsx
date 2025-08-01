import { motion } from "framer-motion";
import { BookOpen, Hash, Star, Bus, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InfoCards() {
  return (
    <div className="grid md:grid-cols-2 gap-8 mb-12">
      {/* Subject Info Panel */}
      <motion.div 
        className="glassmorphism rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ y: -4 }}
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="text-white text-2xl" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 font-poppins">
            Subject Information
          </h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl">
            <div className="flex items-center">
              <BookOpen className="text-indigo-500 mr-3" size={20} />
              <span className="font-medium text-slate-700 dark:text-slate-300">Subject</span>
            </div>
            <span className="text-slate-800 dark:text-white font-semibold">Computer Networks</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl">
            <div className="flex items-center">
              <Hash className="text-purple-500 mr-3" size={20} />
              <span className="font-medium text-slate-700 dark:text-slate-300">Subject Code</span>
            </div>
            <span className="text-slate-800 dark:text-white font-semibold">CS3501</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl">
            <div className="flex items-center">
              <Star className="text-amber-500 mr-3" size={20} />
              <span className="font-medium text-slate-700 dark:text-slate-300">Credits</span>
            </div>
            <span className="text-slate-800 dark:text-white font-semibold">4</span>
          </div>
        </div>
      </motion.div>

      {/* Faculty Info Card */}
      <motion.div 
        className="glassmorphism rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ y: -4 }}
      >
        <div className="text-center">
          <motion.div 
            className="w-24 h-24 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
            whileHover={{ scale: 1.1 }}
          >
            <Bus className="text-white text-3xl" />
          </motion.div>
          
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 font-poppins">
            Dr. Priya Sharma
          </h3>
          <p className="text-slate-600 dark:text-slate-300 mb-2">Associate Professor</p>
          <p className="text-slate-500 dark:text-slate-400 mb-6">Department of Computer Science</p>
          
          <div className="flex justify-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              className="glassmorphism hover:bg-blue-500 hover:text-white transition-all duration-300"
              data-testid="button-faculty-linkedin"
            >
              <Linkedin className="text-blue-600 dark:text-blue-400" size={20} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="glassmorphism hover:bg-green-500 hover:text-white transition-all duration-300"
              data-testid="button-faculty-email"
            >
              <Mail className="text-green-600 dark:text-green-400" size={20} />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
