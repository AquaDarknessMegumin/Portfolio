type SkillLogoProps = {
  name: string
  className?: string
}

const ReactIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
  </svg>
)

export default function SkillLogo({ name, className = 'size-6' }: SkillLogoProps) {
  switch (name) {
    case 'React':
    case 'React Native':
      return <ReactIcon />
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111111" />
          <path d="M8.2 16.4V7.8l8.6 10.7" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M15.8 7.8v5.6" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    case 'Expo':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4.2 18.2 10.6 6.2c.6-1.1 2.2-1.1 2.8 0l6.4 12a1 1 0 0 1-1.7 1l-6.1-10-6.1 10a1 1 0 0 1-1.7-1Z" fill="#111111" />
        </svg>
      )
    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M21 4.4 12.5 20a.6.6 0 0 1-1 0L3 4.4a.5.5 0 0 1 .5-.7l8.5 1.5 8.5-1.5a.5.5 0 0 1 .5.7Z" fill="#646CFF" />
          <path d="m14.8 3.2-5 1 .4 6.2 2.4-.5-.5 4.2 4.6-6.2-2.2.4 1.3-4.6a.4.4 0 0 0-1-.5Z" fill="#FFD62E" />
        </svg>
      )
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.6L12 21l-6.5-2.4L4 3Z" fill="#E34F26" />
          <path d="M12 4.6v14.7l5.2-1.9L18.4 4.6H12Z" fill="#EF652A" />
          <path d="M7.5 7.4h9l-.3 2.3H10l.2 2.2h5.7l-.5 5-3.4 1.1-3.4-1.1-.2-2.3h2.2l.1 1.1 1.3.4 1.3-.4.2-1.9H8.1L7.5 7.4Z" fill="#FFFFFF" />
        </svg>
      )
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.6L12 21l-6.5-2.4L4 3Z" fill="#1572B6" />
          <path d="M12 4.6v14.7l5.2-1.9L18.4 4.6H12Z" fill="#33A9DC" />
          <path d="M7.5 7.4h9l-.3 2.2H9.8l.2 2h5.8l-.5 5.3-3.3 1.1-3.3-1.1-.2-2.3h2.1l.1 1.1 1.3.4 1.3-.4.2-2.1H8.1l-.6-6.2Z" fill="#FFFFFF" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4C15.6 7.1 14.5 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4-1-1-2.1-2.1-4.6-2.1Z" fill="#06B6D4" />
        </svg>
      )
    case 'Material UI':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M2 5.5 7 8.4v5.8L4.5 12.8V9.9L2 8.5V5.5Zm0 0 5 2.9 5-2.9v3L7 11.4l-5-2.9v-3Z" fill="#007FFF" />
          <path d="M12 5.5 17 8.4v3L12 8.5v-3Zm5 2.9L22 5.5v6.8l-7.5 4.3-2.5-1.4 7.5-4.3V8.4L17 9.9V8.4Z" fill="#007FFF" />
          <path d="M14.5 16.6 17 18l5-2.9v-2.8l-7.5 4.3Z" fill="#0059B2" />
        </svg>
      )
    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="4.5" fill="#7952B3" />
          <path d="M9 7.2h4.2c1.7 0 2.8.9 2.8 2.3 0 1-.6 1.8-1.5 2.1v.1c1.2.2 2 1.1 2 2.4 0 1.7-1.3 2.7-3.3 2.7H9V7.2Zm2 4h1.8c.9 0 1.4-.4 1.4-1.2 0-.7-.5-1.1-1.4-1.1H11v2.3Zm0 4h2c1 0 1.5-.5 1.5-1.3 0-.8-.6-1.2-1.6-1.2H11v2.5Z" fill="#FFFFFF" />
        </svg>
      )
    case 'Framer Motion':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6 3h12v6h-6L6 3Zm0 6h6l6 6H6V9Zm0 6h6v6l-6-6Z" fill="#0055FF" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z" fill="#339933" />
          <text x="12" y="15.2" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">JS</text>
        </svg>
      )
    case 'Express.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#1F2937" />
          <text x="12" y="15.2" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="monospace">ex</text>
        </svg>
      )
    case 'REST APIs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0F766E" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 5l-4 14" />
        </svg>
      )
    case 'JWT Authentication':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g transform="translate(12 12)">
            <rect x="-1.2" y="-9.5" width="2.4" height="6.5" rx="1.2" fill="#000000" />
            <rect x="-1.2" y="3" width="2.4" height="6.5" rx="1.2" fill="#D63AFF" />
            <rect x="-1.2" y="-9.5" width="2.4" height="6.5" rx="1.2" transform="rotate(72)" fill="#00F2E6" />
            <rect x="-1.2" y="-9.5" width="2.4" height="6.5" rx="1.2" transform="rotate(144)" fill="#FB015B" />
            <rect x="-1.2" y="-9.5" width="2.4" height="6.5" rx="1.2" transform="rotate(216)" fill="#00B9F1" />
            <rect x="-1.2" y="-9.5" width="2.4" height="6.5" rx="1.2" transform="rotate(288)" fill="#000000" />
          </g>
        </svg>
      )
    case 'bcrypt':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#334155" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" fill="#CBD5E1" stroke="#334155" />
          <path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" />
          <circle cx="12" cy="15" r="1.4" fill="#334155" stroke="none" />
        </svg>
      )
    case 'Yup':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#16A34A" />
          <path d="m7.8 12.2 2.9 2.9 5.5-5.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'Nodemailer':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="#0F9ED5" />
          <path d="m3.8 7 8.2 6 8.2-6" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'Cloudflare Turnstile':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6.8 17h11.3a3.4 3.4 0 0 0 .4-6.8 4.8 4.8 0 0 0-9.1-1.3A3.8 3.8 0 0 0 6.8 17Z" fill="#F38020" />
          <path d="M16.2 12.2a2.8 2.8 0 0 1 2.7 4.8h2.2a3.3 3.3 0 0 0-4.9-4.8Z" fill="#FAAE40" />
        </svg>
      )
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 16.5c2.2-1 4-2.8 5.2-5.4 1.3-2.9 3.6-4.7 6.8-5.1-1.3 1.4-2.2 2.9-2.5 4.4 2.3.4 4.1 1.7 5.5 3.6-1.9-.6-3.7-.7-5.5-.1-1.2 1.8-2.9 2.9-5.1 3.3L4 16.5Z" fill="#00758F" />
          <circle cx="15.2" cy="8.2" r="0.8" fill="#F29111" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="11.5" rx="7.5" ry="6.8" fill="#336791" />
          <path d="M8.5 13.5c0 2.8 1.5 5 3.5 5s3.5-2.2 3.5-5" fill="#336791" />
          <circle cx="9.6" cy="10.5" r="1.2" fill="#FFFFFF" />
          <circle cx="14.4" cy="10.5" r="1.2" fill="#FFFFFF" />
          <path d="M12 12.2v4.6a1.4 1.4 0 0 0 2.8 0" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      )
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5s5.8 5.1 5.8 10.6c0 3.7-2.4 6.2-5 7.4L12 21.5l-.8-1c-2.6-1.2-5-3.7-5-7.4C6.2 7.6 12 2.5 12 2.5Z" fill="#47A248" />
          <path d="M12 5v15.5" stroke="#B7E4B8" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M13.3 2.7a.8.8 0 0 1 1.4.5v7.5h5.2a.8.8 0 0 1 .6 1.3l-9.8 9.3a.8.8 0 0 1-1.4-.5v-7.5H4.1a.8.8 0 0 1-.6-1.3l9.8-9.3Z" fill="#3ECF8E" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <text x="15.5" y="18.2" textAnchor="end" fill="#141512" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">JS</text>
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
          <text x="16" y="18.2" textAnchor="end" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">TS</text>
        </svg>
      )
    case 'PHP':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <text x="12" y="14.7" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontStyle="italic" fontFamily="sans-serif">php</text>
        </svg>
      )
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 3c-3.4 0-3.2 1.5-3.2 1.5V6.6h3.3v.7H7.2S4.5 7 4.5 10.6s2.3 3.5 2.3 3.5h1.4v-1.7s-.1-2.3 2.3-2.3h3.9s2.2 0 2.2-2.1V5.2S16.9 3 12 3Zm-1.8 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z" fill="#3776AB" />
          <path d="M12 21c3.4 0 3.2-1.5 3.2-1.5v-2.1h-3.3v-.7h4.9s2.7.3 2.7-3.3-2.3-3.5-2.3-3.5h-1.4v1.7s.1 2.3-2.3 2.3H9.6s-2.2 0-2.2 2.1v2.8S7.1 21 12 21Zm1.8-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" fill="#FFD43B" />
        </svg>
      )
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9.5 4.2c1.2 1.3-1.2 2.2 0 3.6M13.5 3.5c1.3 1.5-1.3 2.6 0 4.3" stroke="#EA2D2E" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.5 11.2h9.5v3.2a4.8 4.8 0 0 1-9.5 0v-3.2Z" fill="#5382A1" />
          <path d="M16 11.8h1.5a2 2 0 0 1 0 4H16" stroke="#5382A1" strokeWidth="1.5" />
          <path d="M5.5 19.2h12" stroke="#EA2D2E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'C':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z" fill="#A8B9CC" />
          <path d="M15.4 9.2a4.5 4.5 0 1 0 0 5.6" fill="none" stroke="#1E3A5F" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )
    case 'C#':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z" fill="#512BD4" />
          <text x="12" y="15.3" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="800" fontFamily="sans-serif">C#</text>
        </svg>
      )
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.2" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.6" r="1.4" fill="#FFFFFF" />
          <circle cx="15.4" cy="11.8" r="1.4" fill="#FFFFFF" />
          <path d="M12 9.6v4.6M10.4 7l5 4.8" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#181717" d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.5 1 2.6 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z" />
        </svg>
      )
    case 'GitLab':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 20.5 3 13.8l2.2-9.2a.5.5 0 0 1 .9-.1L8.4 11h7.2l2.3-6.5a.5.5 0 0 1 .9.1l2.2 9.2L12 20.5Z" fill="#FC6D26" />
          <path d="M12 20.5 8.4 11h7.2L12 20.5Z" fill="#E24329" />
        </svg>
      )
    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4.5 21 19.5H3L12 4.5Z" fill="#111111" />
        </svg>
      )
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="m17 3.2 4 1.9v13.8l-4 1.9-9.2-8.4L4 15.3l-1.5-.8V9.5L4 8.7l3.8 2.9L17 3.2Zm0 4.6-5.2 4.2L17 16.2V7.8Z" fill="#007ACC" />
        </svg>
      )
    case 'ESLint':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z" fill="#4B32C3" />
          <path d="M12 7 16.3 9.5v5L12 17l-4.3-2.5v-5L12 7Z" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      )
    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="m15.6 8.4-5.4 3.4 2.1 2 3.3-5.4Z" fill="#FFFFFF" />
        </svg>
      )
    case 'Vitest':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4.5 7 12 19.5 19.5 7l-4.2 1.2L12 13.8 8.7 8.2 4.5 7Z" fill="#6E9F18" />
          <path d="M15.8 4.2 12 13.8l7.5-6.8-3.7-2.8Z" fill="#FCC72B" />
        </svg>
      )
    case 'Semgrep':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="7.5" cy="12" r="3.2" fill="#2AD291" />
          <circle cx="12" cy="12" r="3.2" fill="#18B87E" />
          <circle cx="16.5" cy="12" r="3.2" fill="#0F8E62" />
        </svg>
      )
    case 'ChatGPT':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#10A37F" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="7.8" r="3.8" />
          <circle cx="15.8" cy="10.8" r="3.8" />
          <circle cx="14.2" cy="15.4" r="3.8" />
          <circle cx="9.8" cy="15.4" r="3.8" />
          <circle cx="8.2" cy="10.8" r="3.8" />
        </svg>
      )
    case 'Gemini':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5c.8 5.2 4.3 8.7 9.5 9.5-5.2.8-8.7 4.3-9.5 9.5-.8-5.2-4.3-8.7-9.5-9.5 5.2-.8 8.7-4.3 9.5-9.5Z" fill="#4285F4" />
        </svg>
      )
    case 'Claude':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#D97757" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
          <path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 18" />
        </svg>
      )
    case 'Microsoft Copilot':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M7.5 7.5a3.5 3.5 0 0 1 6.7-1.4L17 13a3.5 3.5 0 0 1-6.7 1.4L7.5 7.5Z" fill="#2563EB" />
          <path d="M16.5 16.5a3.5 3.5 0 0 1-6.7 1.4L7 11a3.5 3.5 0 0 1 6.7-1.4l2.8 6.9Z" fill="#06B6D4" />
        </svg>
      )
    case 'Perplexity':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#20808D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v18M6.5 6.5l11 11M17.5 6.5l-11 11M5 12h14" />
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
        </svg>
      )
    case 'DeepSeek':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4.5 14c1.5-4.2 5.4-7 9.8-6.4 2.2.3 3.9 1.3 5.2 2.9-1.1.8-2 1.2-3 1.4-.4 3.2-3 5.6-6.3 5.6-2.2 0-4.3-1.2-5.7-3.5Z" fill="#4D6BFE" />
          <circle cx="13.5" cy="11.2" r="1" fill="#FFFFFF" />
        </svg>
      )
    case 'Grok':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" />
          <path d="M7.5 16.5 16.5 7.5" />
        </svg>
      )
    default:
      return (
        <span className="font-mono text-xs font-bold uppercase text-ink" aria-hidden="true">
          {name.slice(0, 2)}
        </span>
      )
  }
}
