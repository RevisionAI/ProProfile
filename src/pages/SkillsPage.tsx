import React, { useState } from 'react';
import { Code, Star, Award, BookOpen } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  experience: string;
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  projects: string[];
  description: string;
}

interface SkillCategory {
  category: string;
  icon: JSX.Element;
  description: string;
  skills: Skill[];
}

const SkillsPage = () => {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const skillCategories: SkillCategory[] = [
    {
      category: "AI & Technical Skills",
      icon: <Code className="w-6 h-6" />,
      description: "Programming languages and AI frameworks for building intelligent solutions",
      skills: [
        {
          name: "Python",
          level: 30,
          experience: "3+ years",
          proficiency: "Beginner",
          projects: ["50+ AI Applications", "AutoGen Frameworks", "CrewAI Solutions"],
          description: "Beginner level Python for AI development, automation, and data analysis"
        },
        {
          name: "Expert Vibe Coding",
          level: 95,
          experience: "4+ years",
          proficiency: "Expert",
          projects: ["AI Applications", "Creative Solutions", "Innovation Projects"],
          description: "Expert-level creative coding and innovative solution development with cutting-edge AI technologies"
        },
        {
          name: "AutoGen",
          level: 85,
          experience: "2+ years",
          proficiency: "Advanced",
          projects: ["Multi-Agent Systems", "AI Workflows", "Client Solutions"],
          description: "Microsoft's multi-agent framework for complex AI automation and workflows"
        },
        {
          name: "CrewAI",
          level: 85,
          experience: "2+ years",
          proficiency: "Advanced",
          projects: ["Collaborative AI Systems", "Business Automation"],
          description: "Advanced multi-agent AI framework for collaborative intelligent systems"
        }
      ]
    },
    {
      category: "Business & Strategy",
      icon: <BookOpen className="w-6 h-6" />,
      description: "Strategic leadership and business transformation expertise",
      skills: [
        {
          name: "AI Strategy",
          level: 95,
          experience: "4+ years",
          proficiency: "Expert",
          projects: ["Revision AI", "Digital Transformation Consulting", "Research Papers"],
          description: "Expert-level AI strategy development and implementation for business transformation"
        },
        {
          name: "Digital Transformation",
          level: 90,
          experience: "4+ years",
          proficiency: "Expert",
          projects: ["MBA Dissertation", "Client Consulting", "4IR Research"],
          description: "Leading organizations through Fourth Industrial Revolution transformations"
        },
        {
          name: "Marketing Leadership",
          level: 95,
          experience: "20+ years",
          proficiency: "Expert",
          projects: ["3 Shopping Centres", "Vodacom Sponsorships", "Brand Activations"],
          description: "Two decades of marketing leadership across multiple industries and channels"
        },
        {
          name: "Project Management",
          level: 80,
          experience: "15+ years",
          proficiency: "Advanced",
          projects: ["ScrumMaster Certified", "Multiple Client Accounts", "Team Leadership"],
          description: "Certified ScrumMaster with extensive project and team management experience"
        }
      ]
    },
    {
      category: "Platforms & Certifications",
      icon: <Award className="w-6 h-6" />,
      description: "Tools, platforms, and professional certifications",
      skills: [
        {
          name: "Bubble (No-Code)",
          level: 85,
          experience: "3+ years",
          proficiency: "Advanced",
          projects: ["20+ AI Tools", "Rapid Prototyping", "Client MVPs"],
          description: "Advanced no-code development for rapid AI tool prototyping and deployment"
        },
        {
          name: "Research & Analysis",
          level: 95,
          experience: "4+ years",
          proficiency: "Expert",
          projects: ["AI Research Papers", "Technology Reviews", "Market Analysis"],
          description: "Deep research capabilities in AI trends, politics, economics, and societal impact"
        },
        {
          name: "Leadership (Dare to Lead)",
          level: 90,
          experience: "Certified 2022",
          proficiency: "Expert",
          projects: ["Team Development", "Organizational Change", "Vulnerability-Based Leadership"],
          description: "Brené Brown certified practitioner in courage-building and vulnerability-based leadership"
        },
        {
          name: "Entrepreneurship",
          level: 95,
          experience: "20+ years",
          proficiency: "Expert",
          projects: ["Revision AI", "Firetown Brand Activations", "EBH Communications"],
          description: "Serial entrepreneur with multiple successful ventures and business transformations"
        }
      ]
    }
  ];

  const getProficiencyColor = (proficiency: string) => {
    switch (proficiency) {
      case 'Expert': return 'text-yellow-400';
      case 'Advanced': return 'text-green-400';
      case 'Intermediate': return 'text-blue-400';
      default: return 'text-gray-400';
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
              Bridging the gap between traditional business and cutting-edge AI. My skillset combines 20+ years of marketing leadership with advanced AI development and digital transformation expertise.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="space-y-6 bg-gray-900 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-6">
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
                      <div className="flex justify-between mb-2">
                        <div className="space-y-1">
                          <span className="font-medium">{skill.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">{skill.experience}</span>
                            <span className={`text-sm ${getProficiencyColor(skill.proficiency)}`}>
                              {skill.proficiency}
                            </span>
                          </div>
                        </div>
                        <span className="text-yellow-400">{skill.level}%</span>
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
                            <span className="text-xs text-yellow-400">Related Projects:</span>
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
