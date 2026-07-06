import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Rocket, ExternalLink } from 'lucide-react';

type ProjectCategory = 'AI Systems' | 'Platforms' | 'Research' | 'Marketing' | 'All';

interface Project {
  title: string;
  client?: string;
  status: string; // honest engagement status — the same labels used on the CV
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
      title: "CreatorFlow",
      client: "Luminous Afrique Creations",
      status: "Production build · active",
      description: "End-to-end marketing-automation platform unifying agentic AI content generation (Gemini, Veo) with multi-channel publishing across Instagram, TikTok, Facebook, X and LinkedIn.",
      technologies: ["React 19", "TypeScript", "Vercel Serverless", "Firebase", "Gemini", "Veo"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80",
      category: "AI Systems"
    },
    {
      title: "Enza — Tender Automation",
      client: "Sankofa Insurance Brokers",
      status: "Validated prototype",
      description: "Multi-agent platform automating South African government tender responses. A rule-based compliance engine isolates deterministic logic from the LLM — agents draft and reason; rules handle anything that must be exact.",
      technologies: ["LangGraph", "Claude / Azure OpenAI", "FastAPI", "PostgreSQL + pgvector"],
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80",
      category: "AI Systems"
    },
    {
      title: "Municipal Revenue Analytics",
      client: "Lanroc",
      status: "Production · ongoing",
      description: "AI-driven analysis pipeline over large municipal rates-payer datasets, surfacing revenue gaps and informing optimisation strategy — from discovery interviews to a live workflow inside the client's operations.",
      technologies: ["AI Analysis Pipeline", "Municipal Data", "Operational Dashboards"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
      category: "AI Systems"
    },
    {
      title: "AI Gurus LMS",
      client: "Revision AI — owned platform",
      status: "Live platform",
      description: "Full-stack learning-management platform delivering the executive AI-fluency curriculum — LLMs, agents, ethics and deployment strategy for senior leaders. Role-based access, assessments, automated testing and CI/CD.",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "Jest / Playwright", "CI/CD"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80",
      category: "Platforms",
      caseStudyId: "revision-ai"
    },
    {
      title: "Daicor",
      client: "Revision AI — owned product",
      status: "Live pilot",
      description: "First-of-kind South African image-to-image interior décor app: restyle a room photo, edit selected areas, and source similar products — built on a diffusion + segmentation + product-search pipeline.",
      technologies: ["Stable Diffusion", "SAM Segmentation", "Google Lens Pipeline", "React"],
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80",
      category: "Platforms"
    },
    {
      title: "Equipment Knowledge RAG Tool",
      client: "Industrial Digital Twins (Pretoria)",
      status: "Paid POC · delivered",
      description: "RAG-powered internal tool surfacing specs, maintenance documents and standards across 3D-scanned factory equipment — the retrieval pattern later reused for Alpha Plumbing.",
      technologies: ["RAG", "Vector Search", "Python", "Document Intelligence"],
      image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&q=80",
      category: "AI Systems",
      caseStudyId: "industrial-digital-twins"
    },
    {
      title: "Customer-Service Automation",
      client: "Alpha Plumbing",
      status: "Paid POC · delivered",
      description: "RAG-powered customer-service automation with a vector database and WordPress integration — eliminated repetitive front-line communication load.",
      technologies: ["RAG", "Vector Database", "WordPress Integration"],
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80",
      category: "AI Systems",
      caseStudyId: "alpha-plumbing"
    },
    {
      title: "Performance & Injury-Risk AI",
      client: "Marks M Strikers Academy",
      status: "Validated POC",
      description: "AI performance and injury-risk prediction system for a football academy — validated POC endorsed by founder Marks Maponyane (former Bafana Bafana striker) and his coaching staff.",
      technologies: ["Predictive Modelling", "Sports Science Data", "AI Analysis"],
      image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&q=80",
      category: "AI Systems"
    },
    {
      title: "Metropolitan-Municipality Data Infrastructure",
      client: "Contributing architect",
      status: "Proposal · submitted Apr 2026",
      description: "Data-infrastructure and operational-dashboard proposal covering 153 informal settlements (~60,000 households across 49 wards) — the evidence base for a R440M housing-grant reinstatement.",
      technologies: ["Data Infrastructure", "Operational Dashboards", "Public Sector"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80",
      category: "Research"
    },
    {
      title: "AI Readiness & Maturity Framework",
      client: "Authored methodology",
      status: "Published 2026",
      description: "Eight-dimension organisational AI-readiness model (strategy, leadership, culture, data, technology, talent, process, governance) with a four-level maturity scale — the diagnostic behind Revision AI's executive advisory.",
      technologies: ["Research Synthesis", "Maturity Modelling", "Executive Advisory"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80",
      category: "Research"
    },
    {
      title: "OptimAgent Framework",
      client: "Authored methodology",
      status: "Published 2026",
      description: "Agentic pattern for bounded business-system optimisation: a two-agent meta/task architecture for operational use cases like lead scoring, ticket routing and pricing rules.",
      technologies: ["Agentic Architecture", "Multi-Agent Systems", "Research"],
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80",
      category: "Research"
    },
    {
      title: "Firetown Brand Activations Portfolio",
      client: "Firetown — Managing Director",
      status: "2016 – 2020",
      description: "Full-agency marketing delivery: the viral 'Face of Golden Walk' campaign and social media management for the Stoneridge, Golden Walk and Park Meadows shopping centres.",
      technologies: ["Social Media Marketing", "Brand Activation", "Campaign Management"],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80",
      category: "Marketing"
    },
    {
      title: "Vodacom Rugby Sponsorship Innovation",
      client: "Vodacom · SA Rugby",
      status: "2007 – 2013",
      description: "Introduced the R1 million Vodacom Cup prize with R500k allocated to rugby development; managed multi-million-rand sponsorship and national activation across Springbok test series and Currie Cup.",
      technologies: ["Sponsorship Management", "National Activation", "Sports Marketing"],
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80",
      category: "Marketing"
    }
  ];

  const categories: ProjectCategory[] = ['All', 'AI Systems', 'Platforms', 'Research', 'Marketing'];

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
              Named engagements with honest status labels — production systems, paid POCs, validated prototypes and live pilots — plus two decades of marketing delivery.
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
                <div className="relative h-56">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                  <span className="absolute top-4 left-4 px-3 py-1 text-xs font-mono uppercase tracking-wider bg-black/70 border border-yellow-400/40 text-yellow-400 rounded-full">
                    {project.status}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-1 gap-2">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <span className="px-3 py-1 text-sm bg-yellow-400/20 text-yellow-400 rounded-full whitespace-nowrap">
                      {project.category}
                    </span>
                  </div>
                  {project.client && (
                    <div className="text-sm text-gray-400 mb-3">{project.client}</div>
                  )}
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
