import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Features from "@/layouts/features";
import { Typewriter } from "react-simple-typewriter";


export default function About() {
  return (
    <div className="w-full bg-blue-50 pb-20 overflow-hidden">
      {/* ======================= Banner Section ======================= */}
      <div
        className="relative w-full h-[650px] flex items-center justify-center text-center bg-cover lg:bg-contain bg-center transform transition-all duration-1000 hover:scale-[1.02] shadow-2xl rounded-b-3xl"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/8294590/pexels-photo-8294590.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
        }}
      >
        {/* Overlay without blur, enhanced with darker opacity */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70 z-0 rounded-b-3xl"></div>

        {/* Content */}
        <div className="relative z-10 text-white px-6 md:px-20 animate__animated animate__fadeInDown">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Welcome to AI-PrepMate
          </h1>

          <p className="text-xl md:text-2xl font-medium text-gray-200 mb-6 max-w-2xl mx-auto animate__animated animate__fadeInUp animate__delay-1s">
            <Typewriter
              words={[
                "AI-powered Mock Interviews 🤖",
                "Real-time Speech Feedback 🎤",
                "Tailored Interview Questions 🎯",
                "Boost Your Confidence 💪",
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={60}
              deleteSpeed={20}
              delaySpeed={2000}
            />
          </p>
        </div>
      </div>

      {/* ======================= Project Highlights ======================= */}
      <div className="mt-24 px-6 md:px-20 flex flex-col-reverse lg:flex-row items-center gap-14">
        <div className="w-full lg:w-1/2">
          <img
            src="/assets/img/about2.jpg"
            alt="AI Interview"
            className="w-full rounded-2xl shadow-2xl transform hover:scale-105 transition duration-500"
          />
        </div>

        <Card className="w-full lg:w-1/2 bg-white/50 backdrop-blur-lg shadow-2xl rounded-2xl border border-white/20">
          <CardContent className="p-10 space-y-8">
            <h2 className="text-2xl font-bold text-blue-800 animate__animated animate__fadeIn">
              🚀 Project Highlights
            </h2>
            <ul className="list-disc list-inside text-gray-800 space-y-2 animate__animated animate__fadeIn animate__delay-1s">
              <li>AI-Powered Mock Interviews using Google Gemini</li>
              <li>Real-Time Speech Feedback & Communication Analysis</li>
              <li>Secure Authentication with Clerk</li>
              <li>Data Storage & Hosting with Firebase and Vercel</li>
              <li>Clean and Responsive UI with TailwindCSS and Shadcn</li>
            </ul>
            <Separator />
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">React + TypeScript</Badge>
              <Badge variant="secondary">Firebase</Badge>
              <Badge variant="secondary">TailwindCSS</Badge>
              <Badge variant="secondary">Shadcn UI</Badge>
              <Badge variant="secondary">Clerk Auth</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ======================= Features Section ======================= */}
      <div className="mt-28">
        <Features />
      </div>
    </div>
  );
}