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
      company: "Revision AI",
      period: "2024 - Present",
      description: "Founded AI transformation consultancy focused on Fourth Industrial Revolution. Research, consulting, and building AI solutions for organizations navigating digital transformation.",
      details: {
        responsibilities: [
          "AI strategy development and implementation",
          "Research and analysis of emerging AI technologies",
          "Client consultation on digital transformation",
          "Building AI-powered applications and automations",
          "Writing research papers and reports",
          "Community education on AI readiness"
        ],
        achievements: [
          "Built 50+ AI-powered applications, websites, and automations",
          "Implemented AI solutions for Industrial Digital Twins",
          "Partnered with Alpha Plumbing for AI transformation",
          "Published research on AI business frameworks"
        ],
        technologies: ["Python", "AutoGen", "CrewAI", "Bubble", "JavaScript", "AI Frameworks"]
      }
    },
    {
      title: "MD",
      company: "Firetown Brand Activations",
      period: "2017 - 2020",
      description: "Founded and operated successful marketing agency specializing in shopping centre marketing and social media campaigns. Managed multiple high-profile client accounts.",
      details: {
        responsibilities: [
          "Strategic marketing planning and execution",
          "Social media account management and campaigns",
          "Brand activation and event management",
          "Client relationship management",
          "Team leadership and business development"
        ],
        achievements: [
          "Successfully managed 3 shopping centre clients",
          "Created viral 'Face of Golden Walk' campaign",
          "Grew social media followers significantly for clients",
          "Expanded services to include My Gym and Style Office Furniture"
        ],
        technologies: ["Social Media Platforms", "Digital Marketing Tools", "Event Management Systems"]
      }
    },
    {
      title: "Sponsorship Specialist",
      company: "Sail Sports and Entertainment",
      period: "2005 - 2007",
      description: "Started as part-time assistant, quickly promoted to Sponsorship Specialist, then Manager. Responsible for leveraging Vodacom's sponsorship of major rugby tournaments.",
      details: {
        responsibilities: [
          "Vodacom Cup tournament sponsorship management",
          "Partnership development with SABC for prize structure",
          "Strategic sponsorship activation and marketing",
          "Rugby development program coordination",
          "Stakeholder relationship management"
        ],
        achievements: [
          "Introduced R1 million prize for Vodacom Cup winners",
          "Allocated R500,000 for rugby development in winning provinces",
          "Promoted from Assistant to Specialist to Manager in 2 years",
          "Established innovative sponsorship concepts for rugby tournaments"
        ],
        technologies: ["Sports Marketing Platforms", "Partnership Management Systems", "Event Coordination Tools"]
      }
    },
    {
      title: "Marketing Manager",
      company: "Lifestyle Communications (now Primedia Lifestyle)",
      period: "2002 - 2006",
      description: "Started as assistant to marketing managers, promoted to manage three shopping centres. Executed innovative marketing campaigns with limited resources, featuring major celebrities.",
      details: {
        responsibilities: [
          "Marketing strategy development for shopping centres",
          "Event planning and celebrity management",
          "Budget optimization and resource allocation",
          "Vendor management and partnership development",
          "Campaign execution and performance tracking"
        ],
        achievements: [
          "Successfully managed 3 centres: Kempton Square, Davidson, Dobsonville",
          "Hosted 'Mr. and Miss Kempton Square' competitions",
          "Featured celebrities including Mandoza, Zola, and Zambia",
          "Significantly increased visitor numbers through innovative promotions"
        ],
        technologies: ["Event Management Systems", "Marketing Platforms", "Audio/Visual Equipment"]
      }
    },
    {
      title: "Project Manager",
      company: "Blue Label Engage",
      period: "2013 - 2014",
      description: "Managed Vodacom Bulls supporters' club program within Blue Label Telecoms group. Focused on fan engagement, marketing activation, and revenue generation for Bulls Rugby Union.",
      details: {
        responsibilities: [
          "Supporters' club program management",
          "Marketing activation and fan engagement",
          "Season ticket sales support",
          "Partnership development between Blue Label and Bulls",
          "Revenue generation strategy implementation"
        ],
        achievements: [
          "Successfully launched Bulls supporters' club program",
          "Increased fan engagement and season ticket sales",
          "Generated additional revenue streams for Bulls Rugby Union",
          "Strengthened Blue Label-Bulls partnership"
        ],
        technologies: ["CRM Systems", "Ticketing Platforms", "Marketing Automation"]
      }
    },
    {
      title: "Sponsorship Manager",
      company: "Trinergy Brand Connectors",
      period: "2007 - 2013",
      description: "Managed sponsorship portfolios and brand activation strategies. Developed and executed comprehensive sponsorship programs for various clients and brands.",
      details: {
        responsibilities: [
          "Sponsorship portfolio management",
          "Brand activation strategy development",
          "Client relationship management",
          "Strategic partnership negotiations",
          "Campaign execution and performance tracking"
        ],
        achievements: [
          "Successfully managed multiple sponsorship portfolios",
          "Developed innovative brand activation strategies",
          "Enhanced client satisfaction through strategic solutions",
          "Contributed to company's growth in sponsorship market"
        ],
        technologies: ["Sponsorship Management Tools", "Brand Activation Platforms", "Client Management Systems"]
      }
    },
    {
      title: "Sports Science Coordinator",
      company: "Department of Sports and Recreation",
      period: "1999 - 2001",
      description: "Coordinated sports science mobile unit providing fitness testing to historically underprivileged schools. Partnership with Sports Science Institute of South Africa.",
      details: {
        responsibilities: [
          "Mobile unit coordination and logistics",
          "Fitness testing administration",
          "Data analysis and report preparation",
          "School liaison and relationship management",
          "Training program customization and recommendations"
        ],
        achievements: [
          "Tested hundreds of students at underprivileged schools",
          "Provided customized training recommendations",
          "Extended program to sports clubs",
          "Established strong partnership with Sports Science Institute"
        ],
        technologies: ["Fitness Testing Equipment", "Data Analysis Software", "Mobile Unit Technology"]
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
