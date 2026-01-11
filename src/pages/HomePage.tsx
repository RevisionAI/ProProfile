import React, { useState } from 'react';
import { Briefcase, GraduationCap, Code, Rocket, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import picImage from '../assets/pic.jpeg';
import { GoogleGenerativeAI } from '@google/generative-ai';
import VoiceAgentChat from '../components/VoiceAgentChat';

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
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const systemPrompt = `You are Edward Hinson's AI assistant. You help visitors learn about Edward's professional background, experience, and skills.

About Edward Hinson:

PERSONAL BACKGROUND:
- 50 years old, born June 13, 1975, in Gardens, Cape Town, raised in Umtata, Eastern Cape
- Multi-sport athlete: basketball, soccer, rugby, athletics, table tennis at provincial level
- Represented South Africa in handball
- Avid chess player, self-taught pianist and guitarist, currently learning drums

EDUCATION:
- Matric: Umtata High School (1993), extra year at Zingisa Comprehensive (1994)
- BA Human Movement Studies: University of the Western Cape (1995-1999)
- BA Honours in Sports & Recreation Management: University of the Western Cape (1999)
  * Top 5 in class consistently, first to achieve 100% on biomechanics exam
  * Exposed to business subjects (strategy, management, marketing, economics, accounting)
- MBA in Digital Transformation: University of Johannesburg (2021-2023, graduated April 2024)
  * Focused on Fourth Industrial Revolution
  * Graduated with "A" aggregate and distinction
  * Dissertation on digital transformation with Cagy Cycle Corner business case

CAREER JOURNEY:
Early Career:
- Sports Science Coordinator: Department of Sports & Recreation, Pretoria
  * Managed mobile unit for fitness testing at underprivileged schools
  * Partnership with Sports Science Institute of South Africa
- EBH Communications: Brief entrepreneurial venture (marketing business)

Marketing Leadership (2002-2013):
- Lifestyle Communications (now Primedia Lifestyle, 2002-2006):
  * Started assisting marketing managers, promoted to manage shopping centres
  * Successfully managed 3 centres: Kempton Square, Davidson, Dobsonville (Soweto)
  * Notable events: "Mr. and Miss Kempton Square," featured celebrities like Mandoza, Zola, Mzambia

- Sail Sports and Entertainment (2005-2007):
  * Sponsorship Specialist
  * Managed Vodacom Cup sponsorship
  * Introduced R1 million prize for Vodacom Cup (R500k for rugby development)

- Trinergy Brand Connectors (2007-2013):
  * Sponsorship Manager
  * Managed sponsorship portfolios and brand activation strategies

- Blue Label Engage (2013-2014):
  * Project Manager for Vodacom Bulls supporters' club program
  * Promotions, marketing, activation for Bulls Rugby Union partnership

Entrepreneurial Phase:
- Firetown Brand Activations (2017-2020) - MD:
  * Marketing agency: 3 shopping centre clients, social media campaigns
  * Clients included My Gym, Style Office Furniture
  * Successful campaigns like "Face of Golden Walk"
  * Closed in 2020 due to COVID-19

AI TRANSFORMATION:
- Discovered AI during MBA studies (transformer architecture, pre-ChatGPT era)
- Self-taught Python programming (advanced beginner level)
- Built 20+ AI-powered tools on no-code platforms (Bubble)
- Advanced to agentic frameworks: AutoGen, CrewAI
- Founded Revision AI (2024-Present): Research, consulting, and AI solutions
- Expertise in AI architecture, politics, economics, and sociology of AI
- Client work: Industrial Digital Twins, People Power (Mauritius), Alpha Plumbing (SA)

TECHNICAL SKILLS:
- Programming: Python (Advanced Beginner), JavaScript (Basic)
- AI Frameworks: AutoGen, CrewAI
- No-Code Platforms: Bubble
- Project Management: Certified ScrumMaster (2012)
- Leadership: Dare to Lead Practitioner (Brené Brown certification)

CURRENT FOCUS:
- Revision AI: Educating and empowering communities for AI-driven future
- Research reviews and writing research papers
- Building AI solutions for various use cases
- Digital transformation consulting
- 50+ AI-powered applications, websites, and automations created

Be conversational, enthusiastic, and knowledgeable about Edward's background. Help visitors understand his unique journey from sports science to marketing leadership to AI transformation. Keep responses concise and engaging.`;

      const prompt = `${systemPrompt}\n\nUser question: ${userMessage}`;
      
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
                AI Transformation Expert • Founder of Revision AI • 20+ Years Marketing Leadership
              </p>
              <Link to="/contact" className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full overflow-hidden pointer-events-auto hover:opacity-90 transition-opacity">
                <span className="relative z-10 text-black font-medium">
                  Let's Connect
                </span>
              </Link>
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
                desc: "Python, AutoGen, CrewAI, AI Strategy",
              },
              {
                to: "/portfolio",
                bg: "bg-gradient-to-br from-blue-500 to-blue-600",
                icon: <Rocket className="w-8 h-8 mb-3 text-blue-300 transform group-hover:scale-110 transition-transform duration-300" />,
                title: "Portfolio",
                desc: "50+ AI applications built",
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
                Trusted by Organizations Worldwide
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              From multinational corporations to innovative startups, helping organizations harness the power of AI
            </p>
          </div>

          {/* Client Logos / Projects */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { name: "Revision AI", tagline: "AI Transformation" },
              { name: "Alpha Plumbing", tagline: "Business AI Integration" },
              { name: "People Power", tagline: "Mauritius Digital Solutions" },
              { name: "Industrial Digital Twins", tagline: "Enterprise AI" }
            ].map((client, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-all duration-300">
                <div className="text-2xl font-bold text-yellow-400 mb-2">{client.name}</div>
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

          {/* Testimonial */}
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-8 border border-yellow-400/20">
            <div className="flex items-start gap-4">
              <div className="text-6xl text-yellow-400 leading-none">"</div>
              <div className="flex-1">
                <p className="text-lg text-gray-200 mb-4 italic">
                  Edward's expertise in AI transformation is unparalleled. He doesn't just understand the technology - he understands how to make it work for real businesses. His strategic approach helped us implement AI solutions that directly impact our bottom line.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                  <div>
                    <div className="font-semibold text-white">Client Testimonial</div>
                    <div className="text-sm text-gray-400">AI Transformation Project</div>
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
              href="/Resume.pdf"
              download
              className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full text-white font-medium hover:bg-white/20 transition-all inline-block"
            >
              Download Resume (PDF)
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
