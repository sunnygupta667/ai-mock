"use client";

import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  RocketIcon,
  MicIcon,
  MessageCircleIcon,
  ShieldCheckIcon,
  LayoutDashboardIcon,
  UsersIcon,
  BarChart3Icon,
  FileTextIcon,
  CheckCircle2Icon,
} from "lucide-react";

const services = [
  {
    icon: <RocketIcon className="w-8 h-8 text-blue-600" />,
    image: "https://cdn-icons-png.flaticon.com/512/2343/2343943.png",
    title: "AI-Driven Questions",
    description:
      "Smart questions tailored to your job role using Google Gemini AI.",
  },
  {
    icon: <MicIcon className="w-8 h-8 text-green-600" />,
    image: "https://cdn-icons-png.flaticon.com/512/1026/1026492.png",
    title: "Speech Analysis",
    description:
      "Real-time feedback on your verbal responses to boost communication.",
  },
  {
    icon: <ShieldCheckIcon className="w-8 h-8 text-purple-600" />,
    image: "https://cdn-icons-png.flaticon.com/512/747/747376.png",
    title: "Secure Authentication",
    description: "Powered by Clerk for secure login and data privacy.",
  },
  {
    icon: <MessageCircleIcon className="w-8 h-8 text-yellow-500" />,
    image: "https://cdn-icons-png.flaticon.com/512/1946/1946436.png",
    title: "Instant Feedback",
    description: "Get smart suggestions and improvement tips instantly.",
  },
  {
    icon: <UsersIcon className="w-8 h-8 text-red-600" />,
    image: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png",
    title: "Peer Practice",
    description:
      "Connect with peers for mock interviews and collaborative learning.",
  },
  {
    icon: <BarChart3Icon className="w-8 h-8 text-indigo-500" />,
    image: "https://cdn-icons-png.flaticon.com/512/595/595728.png",
    title: "Progress Reports",
    description:
      "Track your improvement and get analytics for focused preparation.",
  },
  {
    icon: <LayoutDashboardIcon className="w-8 h-8 text-pink-600" />,
    image: "https://cdn-icons-png.flaticon.com/512/4768/4768879.png",
    title: "Interactive Dashboard",
    description:
      "One dashboard for all your interview history, analysis, and goals.",
  },
  {
    icon: <FileTextIcon className="w-8 h-8 text-sky-600" />,
    image: "https://cdn-icons-png.flaticon.com/512/1055/1055644.png",
    title: "Resume Insights",
    description:
      "Let AI scan your resume and give valuable improvements instantly.",
  },
  {
    icon: <CheckCircle2Icon className="w-8 h-8 text-lime-600" />,
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    title: "Confidence Booster",
    description:
      "Beat nervousness with proven tips and voice training sessions.",
  },
];

export default function Services() {
  return (
    <section className="relative bg-blue-50 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-300 opacity-20 blur-[120px] top-20 left-10 animate-pulse" />
        <div className="absolute w-[450px] h-[450px] bg-blue-200 opacity-25 blur-[150px] bottom-20 right-10 animate-pulse" />
      </div>

      {/* Hero Section */}
      <div
        className="relative h-[300px] md:h-[500px] bg-cover bg-center flex items-center justify-center z-10"
        style={{
          backgroundImage:
            "url(https://cdn.pixabay.com/photo/2024/06/23/17/03/ai-generated-8848521_1280.jpg)",
        }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center px-4">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold text-white text-center drop-shadow-xl"
          >
            Explore Our Powerful AI Services
          </motion.h2>
        </div>
      </div>

      {/* Services Grid */}
      <div className="relative z-10 py-24 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h3 className="text-4xl font-bold text-blue-900 mb-4">
            What We Offer
          </h3>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Everything you need to nail your next interview – powered by AI,
            designed to build your confidence and polish your skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl hover:border-blue-400 transition-all duration-300">
                <CardContent className="p-8 space-y-5 text-center">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="w-20 h-20 mx-auto mb-2 drop-shadow-md"
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  />
                  <CardTitle className="text-2xl font-semibold text-blue-800">
                    {service.title}
                  </CardTitle>
                  <p className="text-base text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
