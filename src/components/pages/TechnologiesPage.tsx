"use client";

import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";

const techCategories = [
  {
    title: "Frontend",
    color: "from-blue-500 to-blue-700",
    techs: [
      { name: "React", level: 95 },
      { name: "Angular", level: 88 },
      { name: "Next.js", level: 92 },
      { name: "JavaScript", level: 97 },
      { name: "TypeScript", level: 90 },
    ],
  },
  {
    title: "Backend",
    color: "from-green-500 to-green-700",
    techs: [
      { name: "Java", level: 95 },
      { name: "Spring Boot", level: 94 },
      { name: "Node.js", level: 88 },
      { name: "Python", level: 82 },
      { name: "REST APIs", level: 96 },
    ],
  },
  {
    title: "Database",
    color: "from-orange-500 to-orange-700",
    techs: [
      { name: "MySQL", level: 92 },
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 85 },
      { name: "Oracle", level: 80 },
      { name: "Redis", level: 78 },
    ],
  },
  {
    title: "Cloud & DevOps",
    color: "from-purple-500 to-purple-700",
    techs: [
      { name: "AWS", level: 90 },
      { name: "Docker", level: 92 },
      { name: "Kubernetes", level: 85 },
      { name: "Jenkins", level: 88 },
      { name: "Terraform", level: 78 },
    ],
  },
];

const badgeColors: Record<string, string> = {
  Frontend: "bg-blue-50 text-blue-700 border-blue-100",
  Backend: "bg-green-50 text-green-700 border-green-100",
  Database: "bg-orange-50 text-orange-700 border-orange-100",
  "Cloud & DevOps": "bg-purple-50 text-purple-700 border-purple-100",
};

const allTechs = [
  "React", "Angular", "Next.js", "TypeScript", "JavaScript",
  "Java", "Spring Boot", "Node.js", "Python", "Go",
  "MySQL", "PostgreSQL", "MongoDB", "Oracle", "Redis",
  "AWS", "Docker", "Kubernetes", "Jenkins", "GitHub Actions",
  "Terraform", "Kafka", "RabbitMQ", "GraphQL", "REST APIs",
  "Microservices", "CI/CD", "Git", "Nginx", "Linux",
];

export default function TechnologiesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 section-label border-blue-700 bg-blue-900/40 text-blue-300 mb-6">
              Technology Stack
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Modern Technologies We Master
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Our engineers are expert in 50+ technologies across frontend, backend, databases, and cloud platforms.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Tech Categories */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {techCategories.map((cat) => (
              <FadeUp key={cat.title}>
                <div className="p-8 rounded-2xl border border-slate-100 bg-white card-hover">
                  <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-6 border ${badgeColors[cat.title]}`}>
                    {cat.title}
                  </div>
                  <div className="space-y-4">
                    {cat.techs.map((tech) => (
                      <div key={tech.name}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-medium text-[#0B1F3A]">{tech.name}</span>
                          <span className="text-slate-400">{tech.level}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                            style={{ width: `${tech.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* All Technologies Grid */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-4">Our Full Technology Toolkit</h2>
            <p className="text-slate-500">50+ technologies and frameworks in our arsenal</p>
          </FadeUp>
          <StaggerContainer className="flex flex-wrap gap-3 justify-center">
            {allTechs.map((tech) => (
              <StaggerItem key={tech}>
                <span className="px-5 py-2.5 bg-white border border-slate-200 rounded-full text-slate-700 font-medium text-sm hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50 transition-all cursor-default">
                  {tech}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
