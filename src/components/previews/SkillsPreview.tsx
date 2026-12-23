"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
    FaReact,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt,
    FaGithub,
    FaGitlab,
    FaJava,
} from "react-icons/fa";
import {
    SiNextdotjs,
    SiExpo,
    SiVite,
    SiTailwindcss,
    SiMui,
    SiBootstrap,
    SiFramer,
    SiExpress,
    SiJsonwebtokens,
    SiCloudflare,
    SiMysql,
    SiPostgresql,
    SiMongodb,
    SiSupabase,
    SiJavascript,
    SiTypescript,
    SiPhp,
    SiPython,
    SiC,
    SiSharp,
    SiVercel,
    SiEslint,
    SiPostman,
    SiVitest,
    SiOpenai,
    SiGooglegemini,
    SiClaude,
    SiPerplexity,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Webhook, KeyRound, FileCheck2, Mail } from "lucide-react";

const SemgrepIcon = ({ size = 28 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-[#14B8A6]">
        <circle cx="6.5" cy="12" r="2.75" fill="currentColor" />
        <circle cx="12" cy="12" r="2.75" fill="currentColor" opacity="0.85" />
        <circle cx="17.5" cy="12" r="2.75" fill="currentColor" opacity="0.7" />
        <path d="M9.25 12h0M14.75 12h0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const MicrosoftCopilotIcon = ({ size = 28 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="copilot-preview-a" x1="2" y1="6" x2="22" y2="18" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" />
                <stop offset="0.5" stopColor="#22D3EE" />
                <stop offset="1" stopColor="#34D399" />
            </linearGradient>
            <linearGradient id="copilot-preview-b" x1="4" y1="18" x2="20" y2="4" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A855F7" />
                <stop offset="0.55" stopColor="#EC4899" />
                <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
        </defs>
        <path
            d="M17.5 6.5c-1.4-2.1-3.8-3.5-6.5-3.5C7 3 3.7 6 3.1 9.9c-.1.7-.1 1.4 0 2.1.6-2.5 2.8-4.3 5.4-4.3h4.2c1.8 0 3.3 1.5 3.3 3.3 0 1-.4 1.9-1.1 2.5 1.8-.3 3.3-1.6 3.8-3.4.3-1.2-.1-2.5-.9-3.6H17.5z"
            fill="url(#copilot-preview-a)"
        />
        <path
            d="M6.5 17.5c1.4 2.1 3.8 3.5 6.5 3.5 4 0 7.3-3 7.9-6.9.1-.7.1-1.4 0-2.1-.6 2.5-2.8 4.3-5.4 4.3h-4.2c-1.8 0-3.3-1.5-3.3-3.3 0-1 .4-1.9 1.1-2.5-1.8.3-3.3 1.6-3.8 3.4-.3 1.2.1 2.5.9 3.6H6.5z"
            fill="url(#copilot-preview-b)"
        />
    </svg>
);

const DeepSeekIcon = ({ size = 28 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-[#4D6BFE]">
        <path
            d="M20.5 9.2c-.8-.3-1.6-.1-2.3.4-.7-2.6-3-4.6-6-4.6-3.6 0-6.5 2.9-6.5 6.5 0 .7.1 1.4.3 2-.9-.2-1.8-.7-2.4-1.5-.3-.4-.8-.3-.9.2-.2 1.1.1 2.3.8 3.2.8 1 2 1.6 3.3 1.8 1.2 1.6 3.2 2.6 5.4 2.6 3.6 0 6.5-2.6 7-6.1.7-.4 1.3-1 1.7-1.7.3-.6 0-1.3-.4-1.8zm-5.9 3.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
            fill="currentColor"
        />
    </svg>
);

const GrokIcon = ({ size = 28 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-foreground">
        <path
            d="M19.5 4.5 5.6 18.4M12 4.5a7.5 7.5 0 1 0 6.5 3.75"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export function SkillsPreview() {
    const allSkills = [
        // Front-End & Mobile
        { name: "React", icon: <FaReact size={28} className="text-[#61DAFB]" /> },
        { name: "Next.js", icon: <SiNextdotjs size={28} className="text-foreground" /> },
        { name: "React Native", icon: <FaReact size={28} className="text-[#61DAFB]" /> },
        { name: "Expo", icon: <SiExpo size={28} className="text-foreground" /> },
        { name: "Vite", icon: <SiVite size={28} className="text-[#646CFF]" /> },
        { name: "HTML5", icon: <FaHtml5 size={28} className="text-[#E34F26]" /> },
        { name: "CSS3", icon: <FaCss3Alt size={28} className="text-[#1572B6]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss size={28} className="text-[#38B2AC]" /> },
        { name: "Material UI", icon: <SiMui size={28} className="text-[#007FFF]" /> },
        { name: "Bootstrap", icon: <SiBootstrap size={28} className="text-[#7952B3]" /> },
        { name: "Framer Motion", icon: <SiFramer size={28} className="text-[#0055FF]" /> },
        // Backend & Security
        { name: "Node.js", icon: <FaNodeJs size={28} className="text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress size={28} className="text-foreground" /> },
        { name: "REST APIs", icon: <Webhook size={28} className="text-[#38BDF8]" /> },
        { name: "JWT", icon: <SiJsonwebtokens size={28} className="text-[#D63AFF]" /> },
        { name: "bcrypt", icon: <KeyRound size={28} className="text-[#10B981]" /> },
        { name: "Yup", icon: <FileCheck2 size={28} className="text-[#6366F1]" /> },
        { name: "Nodemailer", icon: <Mail size={28} className="text-[#22C55E]" /> },
        { name: "Turnstile", icon: <SiCloudflare size={28} className="text-[#F38020]" /> },
        // Databases
        { name: "MySQL", icon: <SiMysql size={28} className="text-[#4479A1]" /> },
        { name: "PostgreSQL", icon: <SiPostgresql size={28} className="text-[#336791]" /> },
        { name: "MongoDB", icon: <SiMongodb size={28} className="text-[#47A248]" /> },
        { name: "Supabase", icon: <SiSupabase size={28} className="text-[#3ECF8E]" /> },
        // Programming Languages
        { name: "JavaScript", icon: <SiJavascript size={28} className="text-[#F7DF1E]" /> },
        { name: "TypeScript", icon: <SiTypescript size={28} className="text-[#3178C6]" /> },
        { name: "PHP", icon: <SiPhp size={28} className="text-[#777BB4]" /> },
        { name: "Python", icon: <SiPython size={28} className="text-[#3776AB]" /> },
        { name: "Java", icon: <FaJava size={28} className="text-[#007396]" /> },
        { name: "C", icon: <SiC size={28} className="text-[#A8B9CC]" /> },
        { name: "C#", icon: <SiSharp size={28} className="text-[#239120]" /> },
        // Tools, Testing & Platforms
        { name: "Git", icon: <FaGitAlt size={28} className="text-[#F05032]" /> },
        { name: "GitHub", icon: <FaGithub size={28} className="text-foreground" /> },
        { name: "GitLab", icon: <FaGitlab size={28} className="text-[#FC6D26]" /> },
        { name: "Vercel", icon: <SiVercel size={28} className="text-foreground" /> },
        { name: "VS Code", icon: <VscVscode size={28} className="text-[#007ACC]" /> },
        { name: "ESLint", icon: <SiEslint size={28} className="text-[#4B32C3]" /> },
        { name: "Postman", icon: <SiPostman size={28} className="text-[#FF6C37]" /> },
        { name: "Vitest", icon: <SiVitest size={28} className="text-[#6E9F18]" /> },
        { name: "Semgrep", icon: <SemgrepIcon size={28} /> },
        // AI Tools
        { name: "ChatGPT", icon: <SiOpenai size={28} className="text-foreground" /> },
        { name: "Gemini", icon: <SiGooglegemini size={28} className="text-[#8E75B2]" /> },
        { name: "Claude", icon: <SiClaude size={28} className="text-[#D97757]" /> },
        { name: "Copilot", icon: <MicrosoftCopilotIcon size={28} /> },
        { name: "Perplexity", icon: <SiPerplexity size={28} className="text-[#20808D]" /> },
        { name: "DeepSeek", icon: <DeepSeekIcon size={28} /> },
        { name: "Grok", icon: <GrokIcon size={28} /> },
    ];

    return (
        <section className="pt-25 pb-25 relative overflow-hidden">
            <div className="section-divider absolute top-0 left-0 right-0" />

            <div className="container mx-auto px-6 max-w-[1200px] relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-4"
                >
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif font-medium tracking-tighter text-foreground mb-3">
                            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Skills</span>
                        </h2>
                        <p className="text-foreground/50 text-sm md:text-base font-light max-w-md">
                            Technologies I use to bring ideas to life.
                        </p>
                    </div>
                    <Link href="/skills" className="view-more-link shrink-0">
                        View all skills <ArrowRight size={16} />
                    </Link>
                </motion.div>

                {/* Single scrolling row */}
                <div className="relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                    <div className="overflow-hidden flex">
                        <div className="flex w-max gap-6 pr-6 animate-skills-marquee">
                            {[...allSkills, ...allSkills].map((skill, index) => (
                                <div key={index} className="flex flex-col items-center gap-3 group cursor-default shrink-0">
                                    <div className="w-16 h-16 rounded-2xl bg-foreground/[0.03] border border-foreground/10 flex items-center justify-center relative overflow-hidden transition-colors duration-300 group-hover:bg-foreground/[0.06] group-hover:border-primary-500/25">
                                        <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                                            {skill.icon}
                                        </div>
                                    </div>
                                    <span className="text-[10px] tracking-widest text-foreground/35 group-hover:text-foreground/80 transition-colors uppercase font-medium whitespace-nowrap">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
