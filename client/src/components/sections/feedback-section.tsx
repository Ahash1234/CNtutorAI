import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const emojis = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😐", label: "Neutral" }, 
  { emoji: "😕", label: "Confused" }
];

export default function FeedbackSection() {
  const [rating, setRating] = useState(0);
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const [feedback, setFeedback] = useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    if (rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please select a star rating before submitting.",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically send the feedback to your backend
    toast({
      title: "Thank you!",
      description: "Your feedback has been submitted successfully.",
    });

    // Reset form
    setRating(0);
    setSelectedEmoji("");
    setFeedback("");
  };

  return (
    <div className="glassmorphism rounded-2xl p-8 shadow-lg mb-12">
      <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center font-poppins">
        <Star className="text-yellow-500 mr-3 inline" />
        Your Feedback Matters
      </h3>
      
      <div className="max-w-2xl mx-auto">
        {/* Star Rating */}
        <div className="flex justify-center mb-6">
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setRating(star)}
                className="text-3xl transition-colors duration-200"
                data-testid={`star-rating-${star}`}
              >
                <Star 
                  className={`${
                    star <= rating 
                      ? "text-yellow-400 fill-yellow-400" 
                      : "text-gray-300 dark:text-gray-600"
                  } hover:text-yellow-400`}
                />
              </button>
            ))}
          </div>
        </div>
        
        {/* Emoji Feedback */}
        <div className="flex justify-center space-x-4 mb-6">
          {emojis.map((item) => (
            <motion.button
              key={item.emoji}
              onClick={() => setSelectedEmoji(item.emoji)}
              className={`text-3xl p-2 rounded-full transition-all duration-300 ${
                selectedEmoji === item.emoji 
                  ? "scale-125 bg-blue-100 dark:bg-blue-900" 
                  : "hover:scale-110"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              data-testid={`emoji-${item.label.toLowerCase()}`}
            >
              {item.emoji}
            </motion.button>
          ))}
        </div>
        
        {/* Feedback Textarea */}
        <Textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="glassmorphism border-0 mb-4 resize-none"
          rows={4}
          placeholder="Share your thoughts about the learning platform..."
          data-testid="textarea-feedback"
        />
        
        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          data-testid="button-submit-feedback"
        >
          <Send className="mr-2" size={16} />
          Submit Feedback
        </Button>
      </div>
    </div>
  );
}
