import React from 'react';
import { GraduationCap } from 'lucide-react';

const EducationPage = () => {
  const education = [
    {
      degree: "Master of Business Administration (MBA) in Digital Transformation",
      school: "University of Johannesburg Business School",
      period: "2021 - 2023 (Graduated April 2024)",
      description: "Specialized in Fourth Industrial Revolution and digital transformation strategies. Dissertation focused on digital transformation with a business case study of Cajee Cycle Corner, a multi-store retail brand.",
      achievements: [
        "Graduated with 'A' aggregate and distinction",
        "Received distinctions in most subjects",
        "Dissertation earned distinction",
        "Focused on 4IR and digital transformation leadership"
      ]
    },
    {
      degree: "Bachelor of Arts Honours in Sports & Recreation Management",
      school: "University of the Western Cape",
      period: "1999",
      description: "Advanced studies in sports management with exposure to business subjects including strategy, management, human relations, marketing, economics, and accounting. Joint program with BCom Honours students.",
      achievements: [
        "Consistently ranked in top 5 of class",
        "Exposure to comprehensive business curriculum",
        "Sparked interest in commercial side of business",
        "Bridge between sports science and business management"
      ]
    },
    {
      degree: "Bachelor of Arts in Human Movement Studies",
      school: "University of the Western Cape",
      period: "1995 - 1999",
      description: "Comprehensive study of physical education, sports management, and sports coaching. Focus on biomechanics, human movement analysis, and sports science principles.",
      achievements: [
        "Consistently ranked in top 5 of class",
        "First person to achieve 100% on biomechanics exam",
        "Excelled in mathematical and physics analysis of human movement",
        "Strong foundation in sports science and coaching methodology"
      ]
    },
    {
      degree: "Matriculation",
      school: "Umtata High School / Zingisa Comprehensive Senior Secondary School",
      period: "1993 - 1994",
      description: "Completed matriculation at Umtata High School (1993), followed by an additional year at Zingisa Comprehensive (1994) to improve grades for university admission.",
      achievements: [
        "Successfully improved matriculation grades",
        "Gained admission to University of the Western Cape",
        "Demonstrated commitment to academic excellence",
        "Prepared foundation for higher education success"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <GraduationCap className="w-8 h-8 text-yellow-400" />
              <h2 className="text-4xl md:text-5xl font-bold">Education</h2>
            </div>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Academic excellence from sports science to business leadership. My educational journey spans from University of the Western Cape to MBA studies focused on digital transformation and the Fourth Industrial Revolution.
            </p>
          </div>
          <div className="space-y-12">
            {education.map((edu, index) => (
              <div key={index} className="relative border-l-2 border-yellow-400 pl-8 pb-8">
                <div className="absolute w-4 h-4 bg-yellow-400 rounded-full -left-[9px] top-0" />
                <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
                <div className="flex items-center gap-4 text-gray-400 mb-4">
                  <span>{edu.school}</span>
                  <span>•</span>
                  <span>{edu.period}</span>
                </div>
                <p className="text-gray-300 mb-4">{edu.description}</p>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  {edu.achievements.map((achievement, achieveIndex) => (
                    <li key={achieveIndex}>{achievement}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold mb-8 text-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Professional Certifications
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "IBM GenAI for Executives & Business Leaders",
                  detail: "Generative AI use-case formulation for executive decision-makers"
                },
                {
                  name: "Dare to Lead Certified — Brené Brown method",
                  detail: "Courage-building and vulnerability-based leadership · 2023"
                },
                {
                  name: "Certified ScrumMaster",
                  detail: "Agile delivery principles · 2012"
                }
              ].map((cert, index) => (
                <div key={index} className="bg-gray-900 rounded-xl p-6 border border-yellow-400/10 hover:border-yellow-400/30 transition-colors">
                  <h4 className="font-semibold text-white mb-2">{cert.name}</h4>
                  <p className="text-sm text-gray-400">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationPage;
