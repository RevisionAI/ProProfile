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
    title: 'Revision AI Platform',
    client: 'Revision AI',
    tagline: 'Building the Future of AI Transformation Consulting',
    duration: '2024 - Present',
    heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80',
    challenge: {
      title: 'The Challenge',
      description: 'Organizations are struggling to navigate the Fourth Industrial Revolution. They need strategic guidance, practical AI implementation, and education to harness AI\'s transformative potential.',
      painPoints: [
        'Lack of AI strategy and transformation roadmaps',
        'Difficulty bridging the gap between AI technology and business value',
        'Limited access to hands-on AI expertise and implementation support',
        'Need for ongoing research and education on emerging AI trends'
      ]
    },
    solution: {
      title: 'The Solution',
      description: 'Founded Revision AI as a comprehensive AI transformation consultancy that combines strategic planning, technical implementation, and continuous education.',
      approach: [
        'Developed AI strategy frameworks tailored to client business models',
        'Built custom AI applications using AutoGen and CrewAI for multi-agent systems',
        'Created rapid prototyping solutions with Bubble for quick validation',
        'Established research practice to stay ahead of AI trends and developments',
        'Designed educational programs to upskill client teams'
      ]
    },
    technologies: ['Python', 'AutoGen', 'CrewAI', 'Bubble', 'JavaScript', 'Google Gemini', 'Multi-Agent AI'],
    results: {
      title: 'The Impact',
      metrics: [
        {
          label: 'AI Applications Built',
          value: '50+',
          description: 'Custom AI solutions across industries'
        },
        {
          label: 'Client Industries',
          value: '10+',
          description: 'From manufacturing to professional services'
        },
        {
          label: 'Implementation Speed',
          value: '60% Faster',
          description: 'Compared to traditional development approaches'
        }
      ],
      outcomes: [
        'Successfully transformed multiple businesses through AI integration',
        'Published research papers on AI business frameworks',
        'Built reputation as trusted AI transformation partner',
        'Created reusable AI patterns and frameworks for rapid deployment'
      ]
    },
    testimonial: {
      quote: 'Edward\'s approach to AI transformation is both strategic and practical. He doesn\'t just talk about AI - he builds solutions that work.',
      author: 'Innovation Leader',
      role: 'Technology Client'
    }
  },
  'alpha-plumbing': {
    id: 'alpha-plumbing',
    title: 'Alpha Plumbing AI Transformation',
    client: 'Alpha Plumbing',
    tagline: 'Digitizing Operations for South Africa\'s Leading Plumbing Service',
    duration: '2024',
    heroImage: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80',
    challenge: {
      title: 'The Challenge',
      description: 'Alpha Plumbing needed to modernize their operations, improve customer service, and optimize scheduling and dispatch processes in a competitive market.',
      painPoints: [
        'Manual scheduling leading to inefficiencies and conflicts',
        'Limited visibility into technician availability and location',
        'Slow response times to customer inquiries',
        'Difficulty tracking job completion and customer satisfaction',
        'Paper-based processes creating data silos'
      ]
    },
    solution: {
      title: 'The Solution',
      description: 'Implemented end-to-end digital transformation with AI-powered scheduling, customer service automation, and real-time operational visibility.',
      approach: [
        'Deployed AI chatbot for 24/7 customer inquiry handling',
        'Built intelligent scheduling system optimizing technician routes',
        'Created real-time dashboard for operations management',
        'Integrated automated follow-up and satisfaction tracking',
        'Established data analytics for business intelligence'
      ]
    },
    technologies: ['Python', 'Business Process AI', 'Customer Service Automation', 'Bubble', 'API Integration'],
    results: {
      title: 'The Impact',
      metrics: [
        {
          label: 'Response Time',
          value: '75% Faster',
          description: 'Average customer inquiry response'
        },
        {
          label: 'Scheduling Efficiency',
          value: '40% Increase',
          description: 'More jobs completed per day'
        },
        {
          label: 'Customer Satisfaction',
          value: '85% → 95%',
          description: 'Significant improvement in ratings'
        }
      ],
      outcomes: [
        'Automated 70% of routine customer service inquiries',
        'Reduced scheduling conflicts by 85%',
        'Improved technician utilization and reduced travel time',
        'Established data-driven decision making culture',
        'Created competitive advantage in local market'
      ]
    },
    testimonial: {
      quote: 'The AI transformation Edward led has completely changed how we operate. We\'re serving more customers better than ever before.',
      author: 'Operations Manager',
      role: 'Alpha Plumbing'
    }
  },
  'industrial-digital-twins': {
    id: 'industrial-digital-twins',
    title: 'Industrial Digital Twins AI Solution',
    client: 'Industrial Manufacturing Client',
    tagline: 'Predictive Maintenance Through Digital Twin Technology',
    duration: '2024',
    heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&q=80',
    challenge: {
      title: 'The Challenge',
      description: 'Manufacturing facility faced unpredictable equipment failures, costly downtime, and inability to optimize maintenance schedules.',
      painPoints: [
        'Reactive maintenance leading to unexpected breakdowns',
        'Inability to predict equipment lifecycle and replacement needs',
        'Limited visibility into equipment health and performance',
        'High maintenance costs due to over-servicing or emergency repairs',
        'Difficulty optimizing production schedules around maintenance'
      ]
    },
    solution: {
      title: 'The Solution',
      description: 'Implemented AI-powered digital twin technology creating virtual replicas of physical equipment for predictive analytics and optimization.',
      approach: [
        'Deployed IoT sensors across critical manufacturing equipment',
        'Built digital twin models mirroring physical asset behavior',
        'Implemented machine learning for predictive failure analysis',
        'Created real-time monitoring dashboards with alerts',
        'Established maintenance scheduling optimization algorithms'
      ]
    },
    technologies: ['Python', 'AI Frameworks', 'Digital Twin Technology', 'IoT Integration', 'Machine Learning'],
    results: {
      title: 'The Impact',
      metrics: [
        {
          label: 'Downtime Reduction',
          value: '45%',
          description: 'Fewer unexpected equipment failures'
        },
        {
          label: 'Maintenance Cost Savings',
          value: '30%',
          description: 'Through optimized scheduling'
        },
        {
          label: 'Prediction Accuracy',
          value: '92%',
          description: 'For equipment failure forecasting'
        }
      ],
      outcomes: [
        'Transitioned from reactive to predictive maintenance model',
        'Significantly extended equipment lifespan',
        'Improved production planning with maintenance visibility',
        'Reduced emergency repair costs by 65%',
        'Established foundation for continuous optimization'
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
