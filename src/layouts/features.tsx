import { CardTitle } from "@/components/ui/card";
import { BrainCog, Sparkles, UserCheck, Mic, ShieldCheck, Settings2, BarChart4, Clock4, Briefcase } from "lucide-react";
import { motion } from "framer-motion";


const features1 = [
  {
    title: "AI-Powered Feedback",
    description: "Receive intelligent suggestions to improve your responses.",
    icon: <BrainCog className="h-10 w-10 text-purple-600" />,
  },
  {
    title: "Customized Questions",
    description: "Get questions tailored to your experience and role.",
    icon: <Sparkles className="h-10 w-10 text-blue-600" />,
  },
  {
    title: "Performance Analysis",
    description: "Understand your strengths and areas of improvement.",
    icon: <UserCheck className="h-10 w-10 text-green-600" />,
  },
  {
    title: "Speech Feedback",
    description:
      "Practice answering aloud and get real-time AI-based speech analysis.",
    icon: <Mic className="h-10 w-10 text-red-600" />,
  },
  {
    title: "Secure User Access",
    description:
      "Clerk authentication ensures your data is always safe and private.",
    icon: <ShieldCheck className="h-10 w-10 text-yellow-600" />,
  },
  {
    title: "Flexible Interview Modes",
    description:
      "Switch between text or voice interviews to match your comfort.",
    icon: <Settings2 className="h-10 w-10 text-pink-600" />,
  },
  {
    title: "Progress Tracking",
    description:
      "Your past interviews, feedback, and scores are saved to measure growth.",
    icon: <BarChart4 className="h-10 w-10 text-indigo-600" />,
  },
  {
    title: "Domain-Specific Practice",
    description:
      "Select your job field to get relevant, industry-specific questions.",
    icon: <Briefcase className="h-10 w-10 text-emerald-600" />,
  },

  {
    title: "Anytime, Anywhere Access",
    description:
      "Practice interviews at your convenience with a fully responsive platform.",
    icon: <Clock4 className="h-10 w-10 text-orange-500" />,
  },
];


const features = () => {
  return (
    <section
      id="features"
      className="py-20  bg-blue-50"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          ✨ Key Features
        </h2>
        <div className="grid md:grid-cols-3 gap-12">
          {features1.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-2xl rounded-2xl p-6 transition hover:shadow-purple-300"
            >
              <div className="flex items-center mb-4">{feature.icon}</div>
              <CardTitle className="text-xl font-semibold mb-2">
                {feature.title}
              </CardTitle>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default features;