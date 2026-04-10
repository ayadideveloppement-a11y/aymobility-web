import { motion, useScroll, useTransform, MotionValue, useInView } from 'framer-motion';
import { useRef } from 'react';

const experiences = [
  {
    year: "2024 (Jul – Aug)",
    company: "GMI",
    role: "Full-Stack Developer Intern",
    description: "Built marketing automation platform using Angular + Spring Boot, reducing campaign time by 60%. Implemented JWT security, role-based access, and AI chatbot integration lowering support load by 45%.",
    tags: ["Angular", "Spring Boot", "JWT", "AI Chatbot"],
    colorHex: "#DBEAFE",
    accentColor: "#0EA5E9",
    shadowColor: "rgba(14, 165, 233, 0.1)"
  },
  {
    year: "2025 (Apr – Oct)",
    company: "TALYS Consulting",
    role: "LLM Engineer Intern",
    description: "Developed AI loan-risk agent ingesting live banking data via REST APIs. Built RAG system using ChromaDB and DeepSeek-R1 with 45% accuracy improvement. Created configurable KYC/AML scoring engine and deployed services with Docker, Jenkins, Prometheus, and Grafana.",
    tags: ["AI Agents", "RAG", "Docker", "Jenkins"],
    colorHex: "#EBF4FF",
    accentColor: "#38BDF8",
    shadowColor: "rgba(56, 189, 248, 0.1)"
  },
  {
    year: "2023 – Present",
    company: "Freelance",
    role: "Full-Stack Developer",
    description: "Delivered modern e-commerce website (React + FastAPI + Postgres). Developed micro-finance loan & portfolio platform with automated workflows. Built booking tools, WhatsApp AI chatbots, and custom business automation systems.",
    tags: ["React", "FastAPI", "Postgres", "Automation"],
    colorHex: "#BFDBFE",
    accentColor: "#0284C7",
    shadowColor: "rgba(2, 132, 199, 0.1)"
  },
  {
    year: "2024 – 2025",
    company: "Digital Product Studio",
    role: "AI + Web Engineer",
    description: "Designed cinematic digital experiences, interactive websites, and production-ready AI assistants for startups. Specialized in high-performance UI, API integrations, and intelligent agent workflows.",
    tags: ["Next.js", "AI Agents", "WebGL", "API"],
    colorHex: "#93C5FD",
    accentColor: "#0369A1",
    shadowColor: "rgba(3, 105, 161, 0.1)"
  }
];

function Card({
  i,
  progress,
  range,
  scaleValues,
  targetScale,
  experience,
}: {
  i: number;
  progress: MotionValue<number>;
  range: number[];
  scaleValues: number[];
  targetScale: number;
  experience: any;
}) {
  const container = useRef<HTMLDivElement>(null);

  const scale = useTransform(progress, range, scaleValues);
  const brightness = useTransform(progress, [range[0], range[1]], [0.98, 1.05]);
  const shadowStrength = useTransform(progress, [range[0], range[1]], [0.05, 0.15]);

  const y = i === 0
      ? useTransform(progress, [0, 0.12], [600, 0])
      : useTransform(progress, [0, 1], [0, 0]);

  const rotationDeg = [-4, 3, -2, 2];
  const xOffset = [-15, 10, -10, 15];
  const rotate = rotationDeg[i % rotationDeg.length];
  const x = xOffset[i % xOffset.length];

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0 pt-36 md:pt-48 z-10"
    >
      <motion.div
        style={{
          scale,
          y,
          rotate,
          x,
          top: `calc(-5vh + ${i * 25}px)`,
          filter: `brightness(${brightness})`,
        }}
        className="relative flex flex-col w-[95%] md:w-[90%] h-[65vh] md:h-[550px] rounded-2xl md:rounded-3xl border-2 overflow-hidden shadow-xl origin-top"
      >
        <motion.div
          className="flex flex-col h-full p-6 md:p-10 space-y-6"
          style={{
            backgroundColor: experience.colorHex,
            boxShadow: useTransform(
              shadowStrength,
              v => `inset 0 2px 4px rgba(0,0,0,${v})`
            ),
          }}
        >
          <div className="inline-block self-start">
            <span
              className="px-5 py-2 rounded-full text-sm md:text-base font-semibold tracking-wide"
              style={{
                backgroundColor: experience.accentColor,
                color: 'white',
              }}
            >
              {experience.year}
            </span>
          </div>

          <div className="border-b pb-6" style={{ borderColor: `rgba(42,42,42,0.1)` }}>
            <h3 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-tight leading-tight mb-2">
              {experience.company}
            </h3>
            <h4 className="text-xl md:text-2xl font-semibold text-gray-700">
              {experience.role}
            </h4>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto">
            <p className="text-base md:text-lg text-gray-600 leading-relaxed font-light">
              {experience.description}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {experience.tags.map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="px-4 py-1.5 text-sm md:text-base rounded-full font-medium"
                  style={{
                    backgroundColor: 'white',
                    color: experience.accentColor,
                    border: `1.5px solid ${experience.accentColor}`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Experience() {
  const container = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-40% 0px" });

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const titleY = useTransform(scrollYProgress, [0, 0.5], [60, -20]);
  
  const titleWords = "Experience".split(' ');

  return (
    <section
      ref={container}
      className="relative bg-white min-h-[300vh] md:min-h-[400vh]"
      id="experience"
    >
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 order-2 md:order-1">
          {experiences.map((experience, i) => {
            const targetScale = 1 - (experiences.length - i) * 0.05;
            const range = i === 0 ? [0, 0.15, 0.75] : [i * 0.15, 0.75];
            const scaleValues = i === 0 ? [1, 1, targetScale] : [1, targetScale];

            return (
              <Card
                key={i}
                i={i}
                experience={experience}
                progress={scrollYProgress}
                range={range}
                scaleValues={scaleValues}
                targetScale={targetScale}
              />
            );
          })}
        </div>

        {/* Title - Word by Word Reveal (matches About component exactly) */}
        <motion.div
          ref={titleRef}
          style={{ y: titleY }}
          className="w-full md:w-1/2 order-1 md:order-2 h-auto md:h-screen md:sticky top-0 flex flex-col justify-center pl-0 md:pl-4 lg:pl-8 py-20 md:py-0 px-4 md:px-0 mb-32 md:mb-0"
        >
          <div className="mb-6 md:mb-8">
            <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-[#1a1a1a] tracking-tight leading-[1.2]">
              {titleWords.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-4 md:mr-6">
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={isTitleInView ? { y: 0 } : { y: "100%" }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.15,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
            className="text-lg md:text-xl lg:text-2xl text-gray-600 font-light max-w-md leading-relaxed"
          >
            A timeline of my work across AI, full-stack engineering, digital experiences,
            and intelligent systems.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}