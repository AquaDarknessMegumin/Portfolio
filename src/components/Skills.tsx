"use client";

import { motion } from "framer-motion";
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

const SemgrepIcon = ({ size = 32 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-[#14B8A6]">
        <circle cx="6.5" cy="12" r="2.75" fill="currentColor" />
        <circle cx="12" cy="12" r="2.75" fill="currentColor" opacity="0.85" />
        <circle cx="17.5" cy="12" r="2.75" fill="currentColor" opacity="0.7" />
        <path d="M9.25 12h0M14.75 12h0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const MicrosoftCopilotIcon = ({ size = 32 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="copilot-a" x1="2" y1="6" x2="22" y2="18" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" />
                <stop offset="0.5" stopColor="#22D3EE" />
                <stop offset="1" stopColor="#34D399" />
            </linearGradient>
            <linearGradient id="copilot-b" x1="4" y1="18" x2="20" y2="4" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A855F7" />
                <stop offset="0.55" stopColor="#EC4899" />
                <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
        </defs>
        <path
            d="M17.5 6.5c-1.4-2.1-3.8-3.5-6.5-3.5C7 3 3.7 6 3.1 9.9c-.1.7-.1 1.4 0 2.1.6-2.5 2.8-4.3 5.4-4.3h4.2c1.8 0 3.3 1.5 3.3 3.3 0 1-.4 1.9-1.1 2.5 1.8-.3 3.3-1.6 3.8-3.4.3-1.2-.1-2.5-.9-3.6H17.5z"
            fill="url(#copilot-a)"
        />
        <path
            d="M6.5 17.5c1.4 2.1 3.8 3.5 6.5 3.5 4 0 7.3-3 7.9-6.9.1-.7.1-1.4 0-2.1-.6 2.5-2.8 4.3-5.4 4.3h-4.2c-1.8 0-3.3-1.5-3.3-3.3 0-1 .4-1.9 1.1-2.5-1.8.3-3.3 1.6-3.8 3.4-.3 1.2.1 2.5.9 3.6H6.5z"
            fill="url(#copilot-b)"
        />
    </svg>
);

const DeepSeekIcon = ({ size = 32 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-[#4D6BFE]">
        <path
            d="M20.5 9.2c-.8-.3-1.6-.1-2.3.4-.7-2.6-3-4.6-6-4.6-3.6 0-6.5 2.9-6.5 6.5 0 .7.1 1.4.3 2-.9-.2-1.8-.7-2.4-1.5-.3-.4-.8-.3-.9.2-.2 1.1.1 2.3.8 3.2.8 1 2 1.6 3.3 1.8 1.2 1.6 3.2 2.6 5.4 2.6 3.6 0 6.5-2.6 7-6.1.7-.4 1.3-1 1.7-1.7.3-.6 0-1.3-.4-1.8zm-5.9 3.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
            fill="currentColor"
        />
    </svg>
);

const GrokIcon = ({ size = 32 }: { size?: number }) => (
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

export const TOTAL_SKILLS_COUNT = 46;

export function Skills() {
    const skillCategories = [
        {
            title: "Front-End & Mobile",
            skills: [
                { name: "React", icon: <FaReact size={32} className="text-[#61DAFB]" />, color: "#61DAFB" },
                { name: "Next.js", icon: <SiNextdotjs size={32} className="text-foreground" />, color: "#FFFFFF" },
                { name: "React Native", icon: <FaReact size={32} className="text-[#61DAFB]" />, color: "#61DAFB" },
                { name: "Expo", icon: <SiExpo size={32} className="text-foreground" />, color: "#FFFFFF" },
                { name: "Vite", icon: <SiVite size={32} className="text-[#646CFF]" />, color: "#646CFF" },
                { name: "HTML5", icon: <FaHtml5 size={32} className="text-[#E34F26]" />, color: "#E34F26" },
                { name: "CSS3", icon: <FaCss3Alt size={32} className="text-[#1572B6]" />, color: "#1572B6" },
                { name: "Tailwind CSS", icon: <SiTailwindcss size={32} className="text-[#38B2AC]" />, color: "#38B2AC" },
                { name: "Material UI", icon: <SiMui size={32} className="text-[#007FFF]" />, color: "#007FFF" },
                { name: "Bootstrap", icon: <SiBootstrap size={32} className="text-[#7952B3]" />, color: "#7952B3" },
                { name: "Framer Motion", icon: <SiFramer size={32} className="text-[#0055FF]" />, color: "#0055FF" },
            ]
        },
        {
            title: "Backend & Security",
            skills: [
                { name: "Node.js", icon: <FaNodeJs size={32} className="text-[#339933]" />, color: "#339933" },
                { name: "Express.js", icon: <SiExpress size={32} className="text-foreground" />, color: "#FFFFFF" },
                { name: "REST APIs", icon: <Webhook size={32} className="text-[#38BDF8]" />, color: "#38BDF8" },
                { name: "JWT Authentication", icon: <SiJsonwebtokens size={32} className="text-[#D63AFF]" />, color: "#D63AFF" },
                { name: "bcrypt", icon: <KeyRound size={32} className="text-[#10B981]" />, color: "#10B981" },
                { name: "Yup", icon: <FileCheck2 size={32} className="text-[#6366F1]" />, color: "#6366F1" },
                { name: "Nodemailer", icon: <Mail size={32} className="text-[#22C55E]" />, color: "#22C55E" },
                { name: "Cloudflare Turnstile", icon: <SiCloudflare size={32} className="text-[#F38020]" />, color: "#F38020" },
            ]
        },
        {
            title: "Databases",
            skills: [
                { name: "MySQL", icon: <SiMysql size={32} className="text-[#4479A1]" />, color: "#4479A1" },
                { name: "PostgreSQL", icon: <SiPostgresql size={32} className="text-[#336791]" />, color: "#336791" },
                { name: "MongoDB", icon: <SiMongodb size={32} className="text-[#47A248]" />, color: "#47A248" },
                { name: "Supabase", icon: <SiSupabase size={32} className="text-[#3ECF8E]" />, color: "#3ECF8E" },
            ]
        },
        {
            title: "Programming Languages",
            skills: [
                { name: "JavaScript", icon: <SiJavascript size={32} className="text-[#F7DF1E]" />, color: "#F7DF1E" },
                { name: "TypeScript", icon: <SiTypescript size={32} className="text-[#3178C6]" />, color: "#3178C6" },
                { name: "PHP", icon: <SiPhp size={32} className="text-[#777BB4]" />, color: "#777BB4" },
                { name: "Python", icon: <SiPython size={32} className="text-[#3776AB]" />, color: "#3776AB" },
                { name: "Java", icon: <FaJava size={32} className="text-[#007396]" />, color: "#007396" },
                { name: "C", icon: <SiC size={32} className="text-[#A8B9CC]" />, color: "#A8B9CC" },
                { name: "C#", icon: <SiSharp size={32} className="text-[#239120]" />, color: "#239120" },
            ]
        },
        {
            title: "Tools, Testing & Platforms",
            skills: [
                { name: "Git", icon: <FaGitAlt size={32} className="text-[#F05032]" />, color: "#F05032" },
                { name: "GitHub", icon: <FaGithub size={32} className="text-foreground" />, color: "#FFFFFF" },
                { name: "GitLab", icon: <FaGitlab size={32} className="text-[#FC6D26]" />, color: "#FC6D26" },
                { name: "Vercel", icon: <SiVercel size={32} className="text-foreground" />, color: "#FFFFFF" },
                { name: "VS Code", icon: <VscVscode size={32} className="text-[#007ACC]" />, color: "#007ACC" },
                { name: "ESLint", icon: <SiEslint size={32} className="text-[#4B32C3]" />, color: "#4B32C3" },
                { name: "Postman", icon: <SiPostman size={32} className="text-[#FF6C37]" />, color: "#FF6C37" },
                { name: "Vitest", icon: <SiVitest size={32} className="text-[#6E9F18]" />, color: "#6E9F18" },
                { name: "Semgrep", icon: <SemgrepIcon size={32} />, color: "#14B8A6" },
            ]
        },
        {
            title: "AI Tools",
            skills: [
                { name: "ChatGPT", icon: <SiOpenai size={32} className="text-foreground" />, color: "#10A37F" },
                { name: "Gemini", icon: <SiGooglegemini size={32} className="text-[#8E75B2]" />, color: "#8E75B2" },
                { name: "Claude", icon: <SiClaude size={32} className="text-[#D97757]" />, color: "#D97757" },
                { name: "Microsoft Copilot", icon: <MicrosoftCopilotIcon size={32} />, color: "#3B82F6" },
                { name: "Perplexity", icon: <SiPerplexity size={32} className="text-[#20808D]" />, color: "#20808D" },
                { name: "DeepSeek", icon: <DeepSeekIcon size={32} />, color: "#4D6BFE" },
                { name: "Grok", icon: <GrokIcon size={32} />, color: "#FFFFFF" },
            ]
        }
    ];

    return (
        <section id="skills" className="py-32 relative overflow-hidden">
            <div className="section-divider absolute top-0 left-0 right-0" />

            <div className="container mx-auto px-6 max-w-[1200px] relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-medium tracking-tighter text-foreground mb-4">
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Skills</span>
                    </h2>
                    <p className="max-w-lg mx-auto text-sm md:text-base text-foreground/50 font-light leading-relaxed">
                        Technologies I use to bring ideas to life — from frontend polish to backend power.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-16">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            className="relative"
                        >
                            <h3 className="text-xs font-serif tracking-widest uppercase text-primary-500 mb-6 flex items-center gap-3 font-semibold">
                                <span className="w-8 h-[2px] bg-primary-500" />
                                {category.title}
                            </h3>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                                {category.skills.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.05 }}
                                        className="relative group p-5 rounded-2xl glass-card border border-foreground/5 hover:border-primary-500/20 hover:bg-primary-500/5 cursor-default transition-all duration-300 flex items-center gap-4 overflow-hidden"
                                    >
                                        {/* Background Glow */}
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
                                            style={{
                                                background: `radial-gradient(circle at center, ${skill.color}15 0%, transparent 70%)`
                                            }}
                                        />
                                        <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                                            {skill.icon}
                                        </div>
                                        <span className="text-xs font-semibold tracking-wider text-foreground/45 group-hover:text-foreground transition-colors uppercase">
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
