import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react"; // Ensure this is the correct library or file path
import Features from "@/layouts/features";
import { Link } from "react-router-dom";

const teamMembers = [
  {
    name: "Tranter Jaskulski",
    role: "Founder & Specialist",
    img: "https://images.unsplash.com/photo-1634926878768-2a5b3c42f139?fit=clamp&w=400&h=400&q=80",
    email: "tranter.jaskulski@example.com",
    linkdin: "https://www.linkedin.com/in/sunny-gupta-a436302b0/",
  },
  {
    name: "Denice Jagna",
    role: "Tech & M. Specialist",
    img: "https://images.unsplash.com/photo-1634896941598-b6b500a502a7?fit=clamp&w=400&h=400&q=80",
    email: "denice.jagna@example.com",
    linkdin: "https://www.linkedin.com/in/sunny-gupta-a436302b0/",
  },
  {
    name: "Sam Bright",
    role: "Design Strategist",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?fit=clamp&w=400&h=400&q=80",
    email: "sam.bright@example.com",
    linkdin: "https://www.linkedin.com/in/sunny-gupta-a436302b0/",
  },
  {
    name: "Julia Reynolds",
    role: "Marketing Head",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?fit=clamp&w=400&h=400&q=80",
    email: "julia.reynolds@example.com",
    linkdin: "https://www.linkedin.com/in/sunny-gupta-a436302b0/",
  },
];

export const HomePage = () => {
  return (
    <div className="flex-col w-full  bg-blue-50">

     {/* Hero Section */}
<section
  className="relative bg-cover bg-center bg-no-repeat text-white h-[90vh] flex items-center justify-center shadow-2xl overflow-hidden"
  style={{ backgroundImage: "url('/assets/MB.jpg')" }}
  id="hero"
>
  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-blue-800/30 to-sky-950/40 backdrop-blur-[2px] z-0 animate-pulse"></div>

  {/* Floating Gradient Blobs */}
  <div className="absolute w-72 h-72 bg-indigo-500 rounded-full mix-blend-overlay blur-[100px] opacity-25 top-24 left-12 animate-spin-slow"></div>
  <div className="absolute w-72 h-72 bg-sky-500 rounded-full mix-blend-overlay blur-[100px] opacity-25 bottom-24 right-12 animate-spin-slow"></div>

  {/* Content */}
  <motion.div
    initial={{ opacity: 0, y: -40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="z-10 text-center max-w-3xl px-6 py-12 bg-white/10 backdrop-blur-md rounded-3xl shadow-[0_10px_60px_rgba(255,255,255,0.1)] border border-white/20"
  >
    {/* Title with Optional Typing Animation */}
    <h1  className="text-2xl md:text-3xl font-extrabold mb-2 text-white">AI Interview Coach</h1>
    <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight tracking-wide text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">
     
      <span className="typing-text"></span>
    </h1>

    <p className="text-lg md:text-xl font-light text-gray-200 leading-relaxed mb-4">
      An intelligent mock interview platform powered by AI to help you
      practice, analyze, and ace your interviews.
    </p>

    <p className="text-base md:text-lg font-medium text-gray-300 mb-6">
      Built for ambitious students, professionals, and job seekers to
      crack technical and behavioral interviews with confidence.
    </p>

    {/* CTA Button */}
    <a
      href="/about"
      className="inline-block bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 hover:from-sky-700 hover:to-indigo-800 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg transition-all duration-300 hover:scale-105"
    >
      Know More
    </a>
  </motion.div>

  {/* Scroll Indicator */}
  <div className="absolute bottom-6 animate-bounce z-10">
    <a href="#features" className="text-white text-3xl hover:text-sky-300 transition duration-300">
      ↓
    </a>
  </div>
</section>

  <Container>
  <div className="grid lg:grid-cols-2 gap-12 items-center py-20 px-6 md:px-12">
    {/* Text Content */}
    <div className="text-left">
      <h2 className="text-4xl md:text-5xl font-extrabold leading-snug text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-blue-800 t mb-6">
        Elevate Your Interview Game
      </h2>

      <p className="text-lg md:text-xl text-gray-900 font-medium mb-4">
        Smart Interview Coaching Powered by AI
      </p>

      <p className="text-base md:text-lg text-gray-800 mb-8 leading-relaxed">
        Level up your interview skills with{" "}
        <span className="text-blue-700 font-semibold">
          real-time AI feedback
        </span>
        , analytics, and expert-driven questions. Whether you're prepping for
        tech rounds or behavioral interviews — PrepMate has you covered with the
        smartest tools in the game.
      </p>

      <a
        href="/generate"
        className="inline-block bg-gradient-to-r from-slate-800 to-blue-800  hover:from-blue-800 hover:to-cyan-950 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-transform duration-300 hover:scale-105"
      >
        Start Your Mock Interview
      </a>
    </div>

    {/* Image Section */}
    <div className="relative w-full h-[420px] rounded-3xl overflow-hidden shadow-2xl group">
      <img
        src="/assets/img/hero.jpg"
        alt="AI Interview Coach"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
      />
      <div className="absolute top-4 left-4 px-4 py-2 bg-white/80 backdrop-blur-md text-sm font-semibold text-gray-800 rounded-md shadow">
        Interviews Copilot&copy;
      </div>
    </div>
  </div>
</Container>

{/* AI Description and CTA */}
<Container className="py-24">
  <div className="text-center mb-16">
    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-snug">
      Unlock Your Potential with Smart Interview Coaching
    </h2>
    <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
      Personalized AI insights. Real-world simulations. Confidence in every answer.
    </p>
  </div>

  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
    {/* Left Image */}
    <div className="lg:col-span-7">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
        <img
          src="/assets/img/office.jpg"
          alt="AI Mock Interview"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
        />
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent z-10"></div>
      </div>
    </div>

    {/* Right Content Box */}
    <div className="lg:col-span-5 bg-gradient-to-br from-white via-slate-50 to-gray-100 shadow-2xl p-8 md:p-10 rounded-3xl text-center flex flex-col justify-center gap-6">
      <p className="text-gray-800 text-base md:text-lg leading-relaxed font-medium">
        We combine powerful AI with realistic interview environments to
        help you prepare better. Analyze your performance, get instant feedback,
        and boost your confidence.
      </p>

      <Link to="/generate" className="w-full">
        <Button className="w-full bg-gradient-to-r from-sky-700 to-indigo-800 text-white text-lg font-semibold py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2">
          Generate <Sparkles className="h-5 w-5" />
        </Button>
      </Link>
    </div>
  </div>
</Container>


      {/* Features Section */}
         <Features/>

      {/* Team Section */}
      <div className="bg-blue-50 py-12 pb-32 px-4 lg:px-0">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">
              Meet the Team
            </h2>
            <p className="text-base text-gray-600 max-w-xl mx-auto">
              A team of passionate professionals delivering innovation and
              excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative group">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-52 object-cover transform transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-20 transition duration-300 rounded-2xl"></div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">{member.role}</p>
                  <div className="flex justify-center space-x-4 text-gray-400">
                    {/* LinkedIn - Placeholder link */}
                    <a
                      href={member.linkdin}
                      aria-label="LinkedIn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        className="h-5 w-5 hover:text-indigo-600 transition"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M4.98 3.5c0 1.38-1.11 2.5-2.48 2.5S0 4.88 0 3.5 1.11 1 2.48 1 4.98 2.12 4.98 3.5zM0 24V8h5v16H0zm7.5-16h4.8v2.2h.07c.67-1.27 2.3-2.6 4.73-2.6 5.05 0 5.97 3.33 5.97 7.66V24h-5v-7.64c0-1.82-.03-4.16-2.54-4.16-2.55 0-2.95 1.98-2.95 4.03V24h-5V8z" />
                      </svg>
                    </a>
                    {/* Gmail */}
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.email}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Send Email"
                    >
                      <svg
                        className="h-6 w-6 hover:text-red-600 transition"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <path d="M22 6l-10 7L2 6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomePage;
