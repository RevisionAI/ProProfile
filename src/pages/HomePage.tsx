import React, { useState } from 'react';
import { Briefcase, GraduationCap, Code, Rocket, Send, Download, MapPin, Clock, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import picImage from '../assets/pic.jpeg';
import { GoogleGenerativeAI } from '@google/generative-ai';
import VoiceAgentChat from '../components/VoiceAgentChat';
import { PROFILE_KNOWLEDGE } from '../assets/profileKnowledge';

const HomePage = () => {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    {
      type: 'bot',
      message: "Hello! I'm Edward's AI assistant. I'm here to help you learn more about his resume and professional background. What would you like to know?",
    },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;
    
    const userMessage = message;
    setMessage('');
    setChatHistory((prev) => [...prev, { type: 'user', message: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
      if (!apiKey) {
        throw new Error('Google API key not configured');
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

      const prompt = `${PROFILE_KNOWLEDGE}\n\nUser question: ${userMessage}`;
      
      const result = await model.generateContent(prompt);
      const response = result.response;
      const botMessage = response.text();

      setChatHistory((prev) => [
        ...prev,
        {
          type: 'bot',
          message: botMessage,
        },
      ]);
    } catch (error) {
      console.error('Error generating response:', error);
      setChatHistory((prev) => [
        ...prev,
        {
          type: 'bot',
          message: "I apologize, but I'm having trouble responding right now. Please try asking about Edward's experience, education, or skills, and I'll do my best to help!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen w-full flex items-center pt-24">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,165,0,0.1),transparent_50%)] animate-pulse" />
        </div>
        
        {/* Left Aligned Text Overlay */}
        <div className="absolute inset-0 flex items-center z-20 pointer-events-none px-6">
          <div className="max-w-7xl mx-auto w-full">
            <div>
              <h1 className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter mb-8">
                <span className="block">Hello, I'm</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  Edward Hinson
                </span>
              </h1>
              <p className="text-xl md:text-2xl max-w-xl text-gray-300 font-light mb-12">
                AI Transformation Leader • 20 Years Commercial & Marketing Leadership • Founder of Revision AI
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/edward-h.pdf" download className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full overflow-hidden pointer-events-auto hover:opacity-90 transition-opacity inline-flex items-center gap-2">
                  <Download className="w-5 h-5 text-black" aria-hidden="true" />
                  <span className="relative z-10 text-black font-medium">
                    Download CV
                  </span>
                </a>
                <Link to="/contact" className="group relative px-8 py-4 border border-white/30 bg-black/40 backdrop-blur-sm rounded-full overflow-hidden pointer-events-auto hover:bg-white/10 transition-colors">
                  <span className="relative z-10 text-white font-medium">
                    Let's Connect
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative w-full pt-24">
          <div className="max-w-[2000px] mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center">
              <div className="relative z-10">
              </div>
              <div className="relative h-[80vh] md:h-screen w-full">
                <div className="absolute inset-0 w-full h-full">
                  <img 
                    src={picImage} 
                    alt="Edward Hinson"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling text at bottom */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <div className="flex whitespace-nowrap">
            <div className="animate-scroll inline-flex">
              <span className="text-[8vw] font-bold text-white/5">
                AI TRANSFORMATION • DIGITAL STRATEGY • RESEARCH • MARKETING • ENTREPRENEURSHIP • INNOVATION •&nbsp;
              </span>
              <span className="text-[8vw] font-bold text-white/5">
                AI TRANSFORMATION • DIGITAL STRATEGY • RESEARCH • MARKETING • ENTREPRENEURSHIP • INNOVATION •&nbsp;
              </span>
            </div>
          </div>
        </div>
      </section>


      {/* Recruiter Brief — mirrors the CV's Seeking / Location / Availability box */}
      <section className="py-16 relative border-y border-yellow-400/20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-yellow-400 mb-8">
            For recruiters &amp; hiring teams
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 text-yellow-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-gray-500 mb-2">Open to</h3>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Senior AI leadership — Head of AI, AI Strategy / Transformation Lead, Senior AI Consultant, AI Product — <span className="text-yellow-400">or</span> senior commercial &amp; marketing leadership where AI fluency is the differentiator.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-yellow-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-gray-500 mb-2">Location</h3>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Johannesburg, South Africa · remote-ready · genuinely open to international relocation.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-yellow-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-gray-500 mb-2">Availability</h3>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Available immediately · open to permanent or contract roles.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <a
              href="/edward-h.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-black font-medium hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download full CV (PDF)
            </a>
            <span className="text-sm text-gray-500">Comprehensive 3-page CV · updated July 2026</span>
          </div>
        </div>
      </section>

      {/* Spline 3D Scene Section */}
      <section className="py-24 relative">
        <div className="max-w-[2000px] mx-auto px-6">
          <div className="relative h-[60vh] w-full">
            <Spline
              scene="https://prod.spline.design/ad1L3CejxrOSctpR/scene.splinecode"
              className="absolute inset-0 w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
          </div>
          
          {/* Voice Agent Chat - Centered under Spline */}
          <div className="flex justify-center mt-8">
            <VoiceAgentChat position="inline" />
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                to: "/experience",
                bg: "bg-gradient-to-br from-yellow-500 to-yellow-600",
                icon: <Briefcase className="w-8 h-8 mb-3 text-yellow-300 transform group-hover:scale-110 transition-transform duration-300" />,
                title: "Professional Experience",
                desc: "20+ years from sports science to AI",
              },
              {
                to: "/education",
                bg: "bg-gradient-to-br from-green-500 to-green-600",
                icon: <GraduationCap className="w-8 h-8 mb-3 text-green-300 transform group-hover:scale-110 transition-transform duration-300" />,
                title: "Education",
                desc: "MBA with distinction, 3 degrees",
              },
              {
                to: "/skills",
                bg: "bg-gradient-to-br from-purple-500 to-purple-600",
                icon: <Code className="w-8 h-8 mb-3 text-purple-300 transform group-hover:scale-110 transition-transform duration-300" />,
                title: "Skills",
                desc: "LangGraph, RAG, LLM orchestration, AI strategy",
              },
              {
                to: "/portfolio",
                bg: "bg-gradient-to-br from-blue-500 to-blue-600",
                icon: <Rocket className="w-8 h-8 mb-3 text-blue-300 transform group-hover:scale-110 transition-transform duration-300" />,
                title: "Portfolio",
                desc: "Production AI systems for named clients",
              },
            ].map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group relative w-full overflow-hidden rounded-xl h-[180px] sm:h-[200px]"
              >
                <div className={`absolute inset-0 ${card.bg}`}>
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&q=80')] mix-blend-overlay opacity-20" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="relative h-full p-6 flex flex-col items-center justify-center text-center transform group-hover:-translate-y-2 transition-transform duration-300">
                  {card.icon}
                  <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-sm text-white/80">{card.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals Section */}
      <section className="py-24 relative bg-black/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Named Engagements, Honest Status
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Real clients, real systems — each labelled with what it actually is: production, paid POC, validated prototype or live pilot
            </p>
          </div>

          {/* Client Engagements */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { name: "Luminous Afrique", tagline: "CreatorFlow — marketing automation", status: "Production" },
              { name: "Sankofa Brokers", tagline: "Enza — tender automation", status: "Validated POC" },
              { name: "Lanroc", tagline: "Municipal revenue analytics", status: "Production" },
              { name: "Industrial Digital Twins", tagline: "Equipment knowledge RAG", status: "Paid POC" },
              { name: "Alpha Plumbing", tagline: "Customer-service automation", status: "Paid POC" },
              { name: "Marks M Strikers Academy", tagline: "Injury-risk prediction AI", status: "Validated POC" },
              { name: "Daicor", tagline: "AI interior décor app", status: "Live pilot" },
              { name: "AI Gurus LMS", tagline: "Executive AI-fluency platform", status: "Live platform" }
            ].map((client, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-all duration-300">
                <span className="font-mono text-[10px] uppercase tracking-widest text-yellow-400/80 border border-yellow-400/30 rounded-full px-3 py-1 mb-3">{client.status}</span>
                <div className="text-lg font-bold text-white mb-1">{client.name}</div>
                <div className="text-sm text-gray-400">{client.tagline}</div>
              </div>
            ))}
          </div>

          {/* Certifications & Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-2">MBA with Distinction</h3>
              <p className="text-gray-400">Digital Transformation | University of Johannesburg</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-2">50+ AI Applications</h3>
              <p className="text-gray-400">Built across multiple industries and use cases</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-2">20+ Years Experience</h3>
              <p className="text-gray-400">Marketing Leadership to AI Innovation</p>
            </div>
          </div>

          {/* Endorsement — real and named */}
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-8 border border-yellow-400/20">
            <div className="flex items-start gap-4">
              <div className="text-6xl text-yellow-400 leading-none">"</div>
              <div className="flex-1">
                <p className="text-lg text-gray-200 mb-4 italic">
                  AI performance and injury-risk prediction system built and demoed for the Marks M Strikers Academy — a validated proof-of-concept endorsed by the academy's founder and his coaching staff.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                  <div>
                    <div className="font-semibold text-white">Endorsed by Marks Maponyane</div>
                    <div className="text-sm text-gray-400">Former Bafana Bafana striker · Founder, Marks M Strikers Academy</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/experience"
              className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-black font-medium hover:opacity-90 transition-opacity inline-block"
            >
              View Full Experience
            </Link>
            <a
              href="/edward-h.pdf"
              download
              className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full text-white font-medium hover:bg-white/20 transition-all inline-block"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Chatbot Section */}
      <section id="chatbot" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Discuss my Resume
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Have a question? My AI assistant is here to help you 24/7
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6">
            <div
              className="h-[400px] overflow-y-auto mb-4 space-y-4"
              role="log"
              aria-live="polite"
              aria-label="Chat conversation"
            >
              {chatHistory.map((item, index) => (
                <div
                  key={index}
                  className={`flex justify-${item.type === 'bot' ? 'start' : 'end'}`}
                  role="article"
                  aria-label={`${item.type === 'bot' ? 'AI assistant' : 'Your'} message`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black ${item.type === 'bot' ? 'ml-4' : 'mr-4'}`}>
                    {item.message}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start" aria-live="polite" aria-label="AI is typing">
                  <div className="max-w-[80%] p-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black ml-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-black rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-black rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-black rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-4" aria-label="Chat with AI assistant">
              <label htmlFor="chat-input" className="sr-only">Ask a question about Edward's experience</label>
              <input
                id="chat-input"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask me anything about Edward's experience..."
                className="flex-1 bg-white/10 rounded-full px-6 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                disabled={isLoading}
                aria-required="true"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
                aria-label={isLoading ? "Sending message" : "Send message"}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-5 h-5 text-black" aria-hidden="true" />
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
