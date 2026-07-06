import React, { useState } from 'react';
import { Code, Star, Award, BookOpen, Megaphone } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // drives the bar width only — proficiency tier, not a fake precision score
  experience: string;
  proficiency: 'Working' | 'Advanced' | 'Expert';
  projects: string[];
  description: string;
}

interface SkillCategory {
  category: string;
  icon: JSX.Element;
  description: string;
  skills: Skill[];
}

const tierLevel = { Working: 45, Advanced: 70, Expert: 92 } as const;

const SkillsPage = () => {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const skillCategories: SkillCategory[] = [
    {
      category: "Generative AI Engineering",
      icon: <Code className="w-6 h-6" />,
      description: "The current production stack behind Revision AI's client systems",
      skills: [
        {
          name: "Agentic Frameworks",
          level: tierLevel.Advanced,
          experience: "LangGraph · CrewAI · Claude Code · BMAD",
          proficiency: "Advanced",
          projects: ["Enza (Sankofa)", "CreatorFlow", "OptimAgent Framework"],
          description: "Designing and shipping multi-agent systems — orchestration, tool use, and governance-by-architecture for regulated contexts"
        },
        {
          name: "LLM Orchestration & RAG",
          level: tierLevel.Advanced,
          experience: "Claude · GPT · Gemini · Azure OpenAI",
          proficiency: "Advanced",
          projects: ["Industrial Digital Twins", "Alpha Plumbing", "Enza"],
          description: "Retrieval-augmented generation with pgvector, vector search, MCP servers, and multi-model orchestration"
        },
        {
          name: "AI-Native Full-Stack Delivery",
          level: tierLevel.Advanced,
          experience: "Claude Code · Cursor · Codex",
          proficiency: "Advanced",
          projects: ["AI Gurus LMS", "CreatorFlow", "Daicor"],
          description: "Python/FastAPI, TypeScript/React/Next.js and PostgreSQL, produced through an AI-assisted engineering workflow under his own architectural direction — with testing (Jest/Playwright) and CI/CD"
        },
        {
          name: "Diffusion & Vision Pipelines",
          level: tierLevel.Working,
          experience: "Stable Diffusion · SAM · Gemini · Veo",
          proficiency: "Working",
          projects: ["Daicor", "CreatorFlow"],
          description: "Image-to-image generation, segmentation-driven editing and AI video for consumer and marketing products"
        },
        {
          name: "Workflow Automation & Integration",
          level: tierLevel.Advanced,
          experience: "Zapier · Make · APIs",
          proficiency: "Advanced",
          projects: ["Alpha Plumbing", "CreatorFlow publishing"],
          description: "Connecting CRM, marketing and line-of-business tools; replacing fragmented manual workflows with connected ones"
        }
      ]
    },
    {
      category: "AI Strategy & Delivery",
      icon: <BookOpen className="w-6 h-6" />,
      description: "Executive-level AI strategy grounded in hands-on delivery",
      skills: [
        {
          name: "AI Strategy & Readiness",
          level: tierLevel.Expert,
          experience: "4+ years",
          proficiency: "Expert",
          projects: ["AI Readiness & Maturity Framework", "Client advisory"],
          description: "Executive AI advisory and roadmapping; author of an eight-dimension AI-readiness framework with a four-level maturity scale"
        },
        {
          name: "Digital Transformation",
          level: tierLevel.Expert,
          experience: "MBA + 4 years practice",
          proficiency: "Expert",
          projects: ["MBA dissertation (distinction)", "Client consulting"],
          description: "MBA in Digital Transformation applied to real operating businesses — from strategy through to shipped systems"
        },
        {
          name: "Executive AI-Fluency Training",
          level: tierLevel.Advanced,
          experience: "Curriculum author & deliverer",
          proficiency: "Advanced",
          projects: ["AI Gurus LMS", "Executive coaching"],
          description: "LLMs, agents, ethics and deployment strategy for senior leaders — delivered through his own learning platform"
        },
        {
          name: "Research & Analysis",
          level: tierLevel.Expert,
          experience: "Ongoing",
          proficiency: "Expert",
          projects: ["Strategic AI briefings", "OptimAgent Framework"],
          description: "Strategic AI research spanning policy, economics and organisational impact — including briefings on SA AI policy and financial services"
        }
      ]
    },
    {
      category: "Commercial & Marketing Leadership",
      icon: <Megaphone className="w-6 h-6" />,
      description: "Twenty years inside marketing-led, sales-driven businesses",
      skills: [
        {
          name: "Marketing Leadership",
          level: tierLevel.Expert,
          experience: "20+ years",
          proficiency: "Expert",
          projects: ["Firetown (MD)", "Vodacom & SA Rugby", "Shopping centres"],
          description: "Managing-Director-level ownership of a full marketing function: brand, content, social, PR, events, budget and P&L"
        },
        {
          name: "Sponsorship & Brand Activation",
          level: tierLevel.Expert,
          experience: "Vodacom · SA Rugby",
          proficiency: "Expert",
          projects: ["Vodacom Cup R1m prize", "Springbok & Currie Cup activation"],
          description: "Multi-million-rand sponsorship programmes: budget ownership, national activation, stadium branding and experiential delivery"
        },
        {
          name: "Executive Stakeholder Management",
          level: tierLevel.Expert,
          experience: "20+ years",
          proficiency: "Expert",
          projects: ["Vodacom account leadership", "Client advisory"],
          description: "Trusted lead-account and boardroom-level relationships across corporate, agency and public-sector contexts"
        },
        {
          name: "Project Management",
          level: tierLevel.Advanced,
          experience: "ScrumMaster (2012)",
          proficiency: "Advanced",
          projects: ["Multi-client delivery", "Campaign programmes"],
          description: "Certified ScrumMaster with two decades of campaign, programme and delivery management"
        }
      ]
    },
    {
      category: "Certifications & Leadership",
      icon: <Award className="w-6 h-6" />,
      description: "Formal credentials behind the practice",
      skills: [
        {
          name: "MBA, Digital Transformation",
          level: tierLevel.Expert,
          experience: "University of Johannesburg · 2021–2023",
          proficiency: "Expert",
          projects: ["'A' aggregate with distinction"],
          description: "Focused on the Fourth Industrial Revolution; dissertation earned distinction"
        },
        {
          name: "IBM GenAI for Executives & Business Leaders",
          level: tierLevel.Advanced,
          experience: "Certified",
          proficiency: "Advanced",
          projects: ["Executive advisory"],
          description: "Generative AI use-case formulation for executives and business leaders"
        },
        {
          name: "Dare to Lead — Brené Brown method",
          level: tierLevel.Advanced,
          experience: "Certified 2023",
          proficiency: "Advanced",
          projects: ["Team development", "Executive coaching"],
          description: "Certified practitioner in courage-building and vulnerability-based leadership"
        },
        {
          name: "Certified ScrumMaster",
          level: tierLevel.Advanced,
          experience: "Certified 2012",
          proficiency: "Advanced",
          projects: ["Agile delivery"],
          description: "Agile principles applied across client and product delivery"
        }
      ]
    }
  ];

  const getProficiencyColor = (proficiency: string) => {
    switch (proficiency) {
      case 'Expert': return 'text-yellow-400';
      case 'Advanced': return 'text-green-400';
      default: return 'text-blue-400';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Star className="w-8 h-8 text-yellow-400" />
              <h2 className="text-4xl md:text-5xl font-bold">Skills & Expertise</h2>
            </div>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              A dual-track skillset: twenty years of commercial and marketing leadership, and four years designing and shipping production generative-AI systems.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="space-y-6 bg-gray-900 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  {category.icon}
                  <h3 className="text-2xl font-bold">{category.category}</h3>
                </div>
                <p className="text-gray-400 mb-6">{category.description}</p>
                <div className="space-y-8">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="relative"
                      onMouseEnter={() => setActiveSkill(skill.name)}
                      onMouseLeave={() => setActiveSkill(null)}
                    >
                      <div className="flex justify-between mb-2 gap-4">
                        <div className="space-y-1">
                          <span className="font-medium">{skill.name}</span>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-mono text-gray-400">{skill.experience}</span>
                          </div>
                        </div>
                        <span className={`text-sm font-mono uppercase tracking-wider self-start ${getProficiencyColor(skill.proficiency)}`}>
                          {skill.proficiency}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full transition-all duration-300"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      {activeSkill === skill.name && (
                        <div className="absolute z-10 mt-2 p-4 bg-gray-800 rounded-lg shadow-xl w-full">
                          <p className="text-sm text-gray-300 mb-2">{skill.description}</p>
                          <div className="mt-2">
                            <span className="text-xs text-yellow-400">Where it shows up:</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                              {skill.projects.map((project, i) => (
                                <span
                                  key={i}
                                  className="text-xs bg-gray-700 px-2 py-1 rounded"
                                >
                                  {project}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;
