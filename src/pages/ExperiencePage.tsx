import React, { useState } from 'react';
import { Briefcase, Building2, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  details: {
    responsibilities: string[];
    achievements: string[];
    technologies: string[];
  };
}

const ExperiencePage = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const experiences: Experience[] = [
    {
      title: "Founder",
      company: "Revision AI (Pty) Ltd",
      period: "Aug 2024 - Present",
      description: "Generative-AI and marketing-technology consultancy partnering with growing businesses to design, prototype and ship intelligent systems — from AI strategy and readiness through to multi-agent workflows, marketing automation and operational dashboards. Engagements span financial services, municipal data, creative industries and SME services.",
      details: {
        responsibilities: [
          "AI strategy, readiness assessment and executive advisory",
          "Architecting and shipping production generative-AI systems",
          "Agentic workflow and multi-agent platform design",
          "Executive AI-fluency training for senior leaders",
          "Research and strategic AI briefings"
        ],
        achievements: [
          "CreatorFlow (Luminous Afrique Creations): end-to-end marketing-automation platform — agentic AI content generation (Gemini, Veo) with multi-channel publishing. Active production build",
          "Enza (Sankofa Insurance Brokers): multi-agent government-tender automation with a rule-based compliance engine — validated prototype",
          "Lanroc: AI-driven analysis of large municipal rates-payer datasets to surface revenue gaps — production workflow, ongoing",
          "AI Gurus LMS: owned full-stack learning platform delivering the executive AI-fluency curriculum",
          "Industrial Digital Twins & Alpha Plumbing: paid RAG-powered POCs (equipment knowledge tool; customer-service automation)",
          "Daicor: first-of-kind SA image-to-image interior décor app — live consumer pilot",
          "Marks M Strikers Academy: AI performance & injury-risk prediction POC endorsed by Marks Maponyane",
          "Contributing architect on a metropolitan-municipality data-infrastructure proposal (153 informal settlements, ~60,000 households) supporting a R440M housing-grant reinstatement"
        ],
        technologies: ["LangGraph", "CrewAI", "Claude Code", "Claude / GPT / Gemini / Azure OpenAI", "RAG + pgvector", "MCP servers", "Python / FastAPI", "TypeScript / React / Next.js", "PostgreSQL", "Stable Diffusion + SAM"]
      }
    },
    {
      title: "Independent AI Practitioner · MBA Candidate",
      company: "Self-directed",
      period: "May 2020 - Jul 2024",
      description: "Four-year deliberate transition from marketing leadership into AI practice: an MBA in Digital Transformation alongside hands-on AI engineering, moving from no-code prototyping to production agentic systems.",
      details: {
        responsibilities: [
          "MBA in Digital Transformation, University of Johannesburg (2021–2023)",
          "Self-directed AI engineering practice",
          "Strategic AI research and writing"
        ],
        achievements: [
          "Completed the MBA with an 'A' aggregate and distinction; capstone: digital-transformation strategy for Cajee Cycle Corner",
          "Built a portfolio of 50+ AI applications, transitioning from no-code (Bubble) to production AI engineering with agentic frameworks",
          "Authored strategic AI briefings: SA AI policy alignment, post-labour economy scenarios, AI & cybersecurity, memetics in marketing, AI Executive Orders & SA financial services"
        ],
        technologies: ["Python", "Bubble", "Agentic frameworks", "LLM orchestration"]
      }
    },
    {
      title: "Managing Director",
      company: "Firetown Platform Finders",
      period: "Aug 2016 - Apr 2020",
      description: "Owned and ran a marketing agency end-to-end: strategy, P&L, team and delivery for shopping-centre and SME clients.",
      details: {
        responsibilities: [
          "Full ownership of the marketing operating model and P&L — brand, content, social, PR, design, sales pipeline, budget and vendors",
          "Strategic direction with partners; long-term business planning",
          "Team leadership: hiring, performance management, delivery oversight",
          "End-to-end campaign delivery against KPIs and budget"
        ],
        achievements: [
          "Managed three shopping-centre clients: Stoneridge, Golden Walk and Park Meadows",
          "Created the viral 'Face of Golden Walk' campaign and grew client social audiences significantly",
          "Built a repeatable, scalable marketing and client-acquisition system",
          "Expanded services to My Gym and Style Office Furniture"
        ],
        technologies: ["Digital Marketing", "Social Media", "Brand Activation", "Event Management"]
      }
    },
    {
      title: "Project Manager",
      company: "Blue Label Engage",
      period: "2013 - 2014",
      description: "Launched and ran the Vodacom Bulls supporters'-club programme within the Blue Label Telecoms group — fan engagement, marketing activation and revenue generation for the Blue Bulls Rugby Union.",
      details: {
        responsibilities: [
          "Supporters'-club programme management",
          "Marketing activation and fan engagement",
          "Season-ticket sales support",
          "Partnership management between Blue Label and the Bulls"
        ],
        achievements: [
          "Launched the Bulls supporters'-club programme",
          "Drove season-ticket sales and fan engagement",
          "Generated additional revenue streams for the Blue Bulls Rugby Union"
        ],
        technologies: ["CRM", "Ticketing Platforms", "Marketing Activation"]
      }
    },
    {
      title: "Sponsorship Manager — Vodacom & South African Rugby",
      company: "Trinergy",
      period: "2009 - 2013",
      description: "Lead account responsibility for multi-million-rand Vodacom sponsorship and brand-activation programmes, and national-scale activation for South African Rugby.",
      details: {
        responsibilities: [
          "Budget ownership, vendor management and on-the-ground execution",
          "National-scale activation across Springbok test series and Currie Cup",
          "Stadium branding, hospitality and experiential delivery — contracts and logistics through to post-event review",
          "Day-to-day relationships with Vodacom marketing and sponsorship teams and delivery agencies"
        ],
        achievements: [
          "Delivered multi-million-rand sponsorship and activation programmes end-to-end",
          "Ran national activation across South Africa's premier rugby properties",
          "Maintained trusted lead-account status with Vodacom across the engagement"
        ],
        technologies: ["Sponsorship Management", "Brand Activation", "Event Delivery"]
      }
    },
    {
      title: "Sponsorship Specialist → Manager",
      company: "Sail Sport & Entertainment",
      period: "2007 - 2009",
      description: "Managed Vodacom's rugby sponsorship portfolio; promoted from Specialist to Manager.",
      details: {
        responsibilities: [
          "Vodacom Cup tournament sponsorship leverage",
          "Vodacom Tri-Nations and Super Rugby sponsorship management",
          "Free State Cheetahs account management on behalf of Vodacom",
          "Leadership of the sponsorship-specialist team"
        ],
        achievements: [
          "Introduced a R1 million prize for the Vodacom Cup (SABC partnership)",
          "Allocated R500,000 to rugby development in winning provinces",
          "Promoted from Specialist to Manager"
        ],
        technologies: ["Sports Marketing", "Partnership Development", "Sponsorship Activation"]
      }
    },
    {
      title: "Marketing Manager",
      company: "Lifestyle Communications (now Primedia Lifestyle)",
      period: "2003 - 2006",
      description: "Managed marketing for three shopping centres — innovative, celebrity-led activations and community events delivered on lean budgets.",
      details: {
        responsibilities: [
          "Marketing strategy for three shopping centres",
          "Event planning and celebrity management",
          "Budget optimisation and vendor management"
        ],
        achievements: [
          "Managed Kempton Square, Davidson and Dobsonville centres",
          "Hosted 'Mr. and Miss Kempton Square' competitions",
          "Featured artists including Mandoza and Zola; grew visitor numbers through innovative promotions"
        ],
        technologies: ["Event Management", "Retail Marketing", "Community Engagement"]
      }
    },
    {
      title: "Sports Science Coordinator",
      company: "Department of Sport & Recreation",
      period: "1999 - 2001",
      description: "Ran a mobile sports-science testing unit delivering fitness assessment to under-resourced schools, in partnership with the Sports Science Institute of South Africa.",
      details: {
        responsibilities: [
          "Mobile unit coordination and logistics",
          "Fitness testing administration and reporting",
          "School and sports-club liaison"
        ],
        achievements: [
          "Tested hundreds of students at under-resourced schools",
          "Extended the programme to sports clubs",
          "Built a lasting partnership with the Sports Science Institute of South Africa"
        ],
        technologies: ["Fitness Assessment", "Data Analysis", "Programme Coordination"]
      }
    }
  ];

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Briefcase className="w-8 h-8 text-yellow-400" />
              <h2 className="text-4xl md:text-5xl font-bold">Professional Experience</h2>
            </div>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              From sports science coordinator to AI transformation expert. My 20+ year journey spans marketing leadership, entrepreneurship, and cutting-edge AI innovation.
            </p>
          </div>
          <div className="grid gap-6 max-w-3xl mx-auto">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20 relative overflow-hidden bg-[url('/card-bg.png')] bg-cover bg-center"
              >
                <div className="absolute inset-0 bg-zinc-900/70"></div>
                <div className="relative z-10">
                  <div 
                    className="cursor-pointer"
                    onClick={() => toggleCard(index)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold mb-2 text-yellow-400">{exp.title}</h3>
                        <div className="flex items-center gap-4 text-gray-300 mb-4">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4" />
                            <span>{exp.company}</span>
                          </div>
                          <span>•</span>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                        <p className="text-gray-200">{exp.description}</p>
                      </div>
                      <button className="text-yellow-400">
                        {expandedCard === index ? (
                          <ChevronUp className="w-6 h-6" />
                        ) : (
                          <ChevronDown className="w-6 h-6" />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  {expandedCard === index && (
                    <div className="mt-6 pt-6 border-t border-zinc-700">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-yellow-400">Key Responsibilities</h4>
                          <ul className="list-disc list-inside space-y-2 text-gray-200">
                            {exp.details.responsibilities.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-yellow-400">Key Achievements</h4>
                          <ul className="list-disc list-inside space-y-2 text-gray-200">
                            {exp.details.achievements.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-yellow-400">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.details.technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="px-3 py-1 bg-zinc-800 rounded-full text-sm text-gray-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;
