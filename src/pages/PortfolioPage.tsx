import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Rocket, ExternalLink } from 'lucide-react';

type ProjectCategory = 'Applications' | 'Webapps' | 'Agents' | 'Models' | 'All';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  category: ProjectCategory;
  caseStudyId?: string;
}

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const projects: Project[] = [
    {
      title: "Revision AI Platform",
      description: "Comprehensive AI transformation consultancy platform offering research, strategy development, and implementation services for Fourth Industrial Revolution readiness.",
      technologies: ["Python", "AutoGen", "CrewAI", "Research Framework"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80",
      category: "Applications",
      caseStudyId: "revision-ai"
    },
    {
      title: "Industrial Digital Twins AI Solution",
      description: "Advanced AI implementation for industrial digital twin technology, enabling predictive maintenance and operational optimization.",
      technologies: ["Python", "AI Frameworks", "Digital Twin Technology"],
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&q=80",
      category: "Models",
      caseStudyId: "industrial-digital-twins"
    },
    {
      title: "Alpha Plumbing AI Transformation",
      description: "End-to-end digital transformation project implementing AI solutions for business process optimization and customer service enhancement.",
      technologies: ["Python", "Business Process AI", "Customer Service Automation"],
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80",
      category: "Applications",
      caseStudyId: "alpha-plumbing"
    },
    {
      title: "AutoGen Multi-Agent Systems",
      description: "Complex multi-agent AI systems using Microsoft's AutoGen framework for collaborative task automation and intelligent workflow management.",
      technologies: ["Python", "AutoGen", "Multi-Agent AI", "Workflow Automation"],
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80",
      category: "Agents"
    },
    {
      title: "CrewAI Collaborative Intelligence",
      description: "Advanced collaborative AI agents using CrewAI framework for complex problem-solving and business intelligence applications.",
      technologies: ["Python", "CrewAI", "Collaborative AI", "Business Intelligence"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
      category: "Agents"
    },
    {
      title: "20+ Bubble AI Tools",
      description: "Rapid prototyping and deployment of 20+ AI-powered tools using no-code Bubble platform for various client use cases and business needs.",
      technologies: ["Bubble", "No-Code", "Rapid Prototyping", "AI Integration"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80",
      category: "Webapps"
    },
    {
      title: "Firetown Brand Activations Portfolio",
      description: "Comprehensive marketing campaigns including 'Face of Golden Walk' viral campaign and social media management for multiple shopping centres.",
      technologies: ["Social Media Marketing", "Brand Activation", "Campaign Management"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80",
      category: "Applications"
    },
    {
      title: "Vodacom Rugby Sponsorship Innovation",
      description: "Introduced R1 million prize structure for Vodacom Cup with R500k allocated to rugby development, managing major rugby sponsorship properties.",
      technologies: ["Sponsorship Management", "Partnership Development", "Sports Marketing"],
      image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&q=80",
      category: "Applications"
    }
  ];

  const categories: ProjectCategory[] = ['All', 'Applications', 'Webapps', 'Agents', 'Models'];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Rocket className="w-8 h-8 text-yellow-400" />
              <h2 className="text-4xl md:text-5xl font-bold">Portfolio</h2>
            </div>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Showcasing 50+ AI applications, transformative marketing campaigns, and innovative business solutions. From no-code rapid prototyping to enterprise-level AI implementations.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex gap-4 mb-8 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? 'bg-yellow-400 text-black'
                    : 'bg-zinc-800 text-white hover:bg-zinc-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group relative overflow-hidden rounded-xl bg-gray-900 flex flex-col">
                <div className="relative h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <span className="px-3 py-1 text-sm bg-yellow-400/20 text-yellow-400 rounded-full whitespace-nowrap">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-4 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-sm bg-yellow-400/10 text-yellow-400 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.caseStudyId && (
                    <Link
                      to={`/case-study/${project.caseStudyId}`}
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-medium rounded-lg hover:opacity-90 transition-opacity"
                    >
                      View Case Study
                      <ExternalLink className="w-4 h-4" />
                    </Link>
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

export default PortfolioPage;
