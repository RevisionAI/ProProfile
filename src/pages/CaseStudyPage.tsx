import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, Target, TrendingUp, CheckCircle } from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  tagline: string;
  duration: string;
  heroImage: string;
  challenge: {
    title: string;
    description: string;
    painPoints: string[];
  };
  solution: {
    title: string;
    description: string;
    approach: string[];
  };
  technologies: string[];
  results: {
    title: string;
    metrics: Array<{
      label: string;
      value: string;
      description: string;
    }>;
    outcomes: string[];
  };
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

const caseStudies: Record<string, CaseStudy> = {
  'revision-ai': {
    id: 'revision-ai',
    title: 'Revision AI Practice',
    client: 'Revision AI (Pty) Ltd',
    tagline: 'Strategy, Marketing and Build Under One Roof',
    duration: 'Aug 2024 - Present',
    heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80',
    challenge: {
      title: 'The Challenge',
      description: 'Growing businesses know AI matters but struggle to move from curiosity to shipped, working systems. Most advice stops at strategy decks; most builders skip the business context.',
      painPoints: [
        'AI strategy without a delivery path — or delivery without strategy',
        'Fragmented, manual workflows that automation never quite reaches',
        'Regulated contexts where probabilistic AI needs deterministic guardrails',
        'Executive teams that need real AI fluency, not hype'
      ]
    },
    solution: {
      title: 'The Practice',
      description: 'Revision AI pairs executive-level strategy with hands-on delivery: read the commercial reality of the business, find where AI creates genuine leverage, and architect and ship the systems that capture it.',
      approach: [
        'An eight-dimension AI-readiness framework diagnosing where to start and what to sequence',
        'Agentic systems built on LangGraph, CrewAI and Claude Code — with governance-by-architecture for regulated contexts',
        'RAG and vector-search knowledge systems (pgvector) for document-heavy operations',
        'Full-stack delivery in Python/FastAPI and TypeScript/React/Next.js through an AI-native engineering workflow',
        'Executive AI-fluency training delivered through the owned AI Gurus LMS platform'
      ]
    },
    technologies: ['LangGraph', 'CrewAI', 'Claude Code', 'Claude / GPT / Gemini / Azure OpenAI', 'RAG + pgvector', 'Python / FastAPI', 'TypeScript / React / Next.js', 'PostgreSQL'],
    results: {
      title: 'The Record',
      metrics: [
        {
          label: 'Named Engagements',
          value: '9',
          description: 'Each with an honest status: production, paid POC, validated POC or live pilot'
        },
        {
          label: 'AI Applications',
          value: '50+',
          description: 'Built across the 2020-2024 transition and the practice'
        },
        {
          label: 'Sectors',
          value: '4',
          description: 'Financial services, public sector, creative industries, SME services'
        }
      ],
      outcomes: [
        'CreatorFlow (Luminous Afrique Creations): production marketing-automation build, active',
        'Enza (Sankofa Insurance Brokers): validated multi-agent tender-automation prototype',
        'Lanroc: production municipal revenue-analytics workflow, ongoing',
        'Two paid RAG POCs delivered (Industrial Digital Twins, Alpha Plumbing)',
        'Authored the AI Readiness & Maturity Framework and OptimAgent Framework'
      ]
    }
  },
  'alpha-plumbing': {
    id: 'alpha-plumbing',
    title: 'Customer-Service Automation',
    client: 'Alpha Plumbing',
    tagline: 'A Paid RAG POC That Took the Repetition Out of Front-Line Communication',
    duration: '2024 · Paid POC, delivered',
    heroImage: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80',
    challenge: {
      title: 'The Challenge',
      description: 'A busy plumbing services business was losing hours every week to repetitive customer questions — service coverage, pricing structure, process — answered one at a time by people who had better things to do.',
      painPoints: [
        'The same routine questions consuming front-line staff time daily',
        'Answers living in people\'s heads rather than a queryable knowledge base',
        'A WordPress site that informed but couldn\'t converse',
        'No after-hours channel for customer queries'
      ]
    },
    solution: {
      title: 'The Solution',
      description: 'A paid proof-of-concept: a RAG-powered customer-service automation grounded in the company\'s own knowledge, integrated directly into their live WordPress site.',
      approach: [
        'Built a vector-database knowledge base from the company\'s service and process documentation',
        'Deployed a retrieval-augmented chatbot that answers from that knowledge — not from imagination',
        'Integrated the automation into the existing WordPress site',
        'Reused the retrieval pattern proven earlier on the Industrial Digital Twins engagement'
      ]
    },
    technologies: ['RAG', 'Vector Database', 'WordPress Integration', 'LLM Orchestration'],
    results: {
      title: 'The Outcome',
      metrics: [
        {
          label: 'Engagement Type',
          value: 'Paid POC',
          description: 'Scoped, delivered and paid for'
        },
        {
          label: 'Pattern',
          value: 'RAG',
          description: 'Retrieval-augmented generation over a vector knowledge base'
        },
        {
          label: 'Integration',
          value: 'Live Site',
          description: 'Deployed into the client\'s production WordPress site'
        }
      ],
      outcomes: [
        'Eliminated repetitive front-line communication load',
        'Gave customers an always-available answer channel grounded in real company knowledge',
        'Proved the RAG pattern as a reusable Revision AI delivery asset'
      ]
    }
  },
  'industrial-digital-twins': {
    id: 'industrial-digital-twins',
    title: 'Equipment Knowledge RAG Tool',
    client: 'Industrial Digital Twins (Pretoria)',
    tagline: 'Making 3D-Scanned Factory Equipment Answer Questions',
    duration: '2024 · Paid POC, delivered',
    heroImage: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&q=80',
    challenge: {
      title: 'The Challenge',
      description: 'A digital-twin company 3D-scans factory equipment — but the specs, maintenance documents and standards behind that equipment lived in scattered documents that took real time to search.',
      painPoints: [
        'Technical documentation scattered across formats and locations',
        'Slow manual lookup of specs and standards during real work',
        'Rich 3D-scan assets disconnected from the documents that describe them'
      ]
    },
    solution: {
      title: 'The Solution',
      description: 'A paid proof-of-concept: a RAG-powered internal tool that surfaces specs, maintenance documentation and standards across the company\'s 3D-scanned factory equipment on demand.',
      approach: [
        'Indexed equipment specs, maintenance documents and standards into a vector knowledge base',
        'Built a retrieval-augmented query tool over that base for internal use',
        'Validated the retrieval pattern that was later reused for Alpha Plumbing\'s customer-service automation'
      ]
    },
    technologies: ['RAG', 'Vector Search', 'Python', 'Document Intelligence'],
    results: {
      title: 'The Outcome',
      metrics: [
        {
          label: 'Engagement Type',
          value: 'Paid POC',
          description: 'Scoped, delivered and paid for'
        },
        {
          label: 'Pattern',
          value: 'RAG',
          description: 'Retrieval over technical documentation'
        },
        {
          label: 'Reuse',
          value: '1:2',
          description: 'The same pattern powered the Alpha Plumbing engagement'
        }
      ],
      outcomes: [
        'Turned scattered technical documentation into an on-demand answer system',
        'Demonstrated retrieval-augmented AI on real industrial documentation',
        'Established a reusable retrieval pattern for document-heavy operations'
      ]
    }
  }
};

const CaseStudyPage = () => {
  const { id } = useParams<{ id: string }>();
  const caseStudy = id ? caseStudies[id] : null;

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
          <Link to="/portfolio" className="text-yellow-400 hover:underline">
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Back Button */}
      <div className="pt-32 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-yellow-400 font-semibold mb-4">{caseStudy.client}</div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  {caseStudy.title}
                </span>
              </h1>
              <p className="text-2xl text-gray-300 mb-8">{caseStudy.tagline}</p>
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar className="w-5 h-5" />
                <span>{caseStudy.duration}</span>
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <img
                src={caseStudy.heroImage}
                alt={caseStudy.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Challenge Section */}
      <section className="py-16 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-8 h-8 text-yellow-400" />
                <h2 className="text-3xl font-bold">{caseStudy.challenge.title}</h2>
              </div>
              <p className="text-lg text-gray-300 mb-8">{caseStudy.challenge.description}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-yellow-400">Key Pain Points</h3>
              <ul className="space-y-3">
                {caseStudy.challenge.painPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-8 h-8 text-yellow-400" />
                <h2 className="text-3xl font-bold">{caseStudy.solution.title}</h2>
              </div>
              <p className="text-lg text-gray-300 mb-8">{caseStudy.solution.description}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-yellow-400">Our Approach</h3>
              <ul className="space-y-3">
                {caseStudy.solution.approach.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold mb-4">Technologies Used</h3>
            <div className="flex flex-wrap gap-3">
              {caseStudy.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-500/10 to-orange-500/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-12">
            <TrendingUp className="w-8 h-8 text-yellow-400" />
            <h2 className="text-3xl font-bold">{caseStudy.results.title}</h2>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {caseStudy.results.metrics.map((metric, index) => (
              <div key={index} className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
                  {metric.value}
                </div>
                <div className="text-xl font-semibold text-white mb-2">{metric.label}</div>
                <div className="text-sm text-gray-400">{metric.description}</div>
              </div>
            ))}
          </div>

          {/* Outcomes */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-yellow-400">Key Outcomes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {caseStudy.results.outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      {caseStudy.testimonial && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-yellow-400/20">
              <div className="flex items-start gap-4">
                <div className="text-6xl text-yellow-400 leading-none">"</div>
                <div className="flex-1">
                  <p className="text-xl text-gray-200 mb-6 italic">
                    {caseStudy.testimonial.quote}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                    <div>
                      <div className="font-semibold text-white">{caseStudy.testimonial.author}</div>
                      <div className="text-sm text-gray-400">{caseStudy.testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg text-gray-400 mb-8">
            Let's discuss how AI can drive similar results for your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-black font-medium hover:opacity-90 transition-opacity inline-block"
            >
              Start Your Transformation
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full text-white font-medium hover:bg-white/20 transition-all inline-block"
            >
              View More Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyPage;
