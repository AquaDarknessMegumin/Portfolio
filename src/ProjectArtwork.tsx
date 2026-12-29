export default function ProjectArtwork({ kind }: { kind: 'check-in' | 'fitness' | 'booking' }) {
  const grid = 'bg-[linear-gradient(#ffffff13_1px,transparent_1px),linear-gradient(90deg,#ffffff13_1px,transparent_1px)] bg-size-[24px_24px]'

  return (
    <div aria-hidden="true" className={`${grid} relative overflow-hidden bg-[#232520]`}>
      <svg viewBox="0 0 400 240" className="mx-auto block aspect-[5/3] max-h-80 w-full">
        {kind === 'check-in' && (
          <g>
            <circle cx="200" cy="120" r="98" fill="none" stroke="#69704B" strokeDasharray="4 5" />
            <path d="M23 120h354M200 17v206" stroke="#6c704e" strokeDasharray="2 6" />
            <g transform="rotate(-12 175 125)">
              <path d="M54 72h234v41a13 13 0 0 0 0 26v40H54v-40a13 13 0 0 0 0-26Z" fill="#f5f3eb" stroke="#141512" strokeWidth="2" />
              <path d="M112 72v107" stroke="#141512" strokeDasharray="4 5" />
              <path d="M73 91v70m7-70v70m9-70v70m8-70v70" stroke="#141512" strokeWidth="2" />
              <text x="132" y="128" fill="#141512" fontFamily="Space Grotesk, sans-serif" fontSize="24" fontWeight="700">G–EVENTS</text>
              <text x="133" y="151" fill="#141512" fontFamily="Space Mono, monospace" fontSize="11">EVENT PASS</text>
            </g>
            <g transform="translate(248 67)">
              <rect width="104" height="104" rx="15" fill="#edfc65" stroke="#141512" strokeWidth="2" />
              <path d="M21 36V21h15m32 0h15v15m0 32v15H68m-32 0H21V68" fill="none" stroke="#141512" strokeWidth="2" />
              <path d="M34 34h14v14H34zm23 0h14v14H57zM34 57h14v14H34z" fill="none" stroke="#141512" strokeWidth="3" />
              <path d="M55 55h7v7h-7zm9 9h8v8h-8zm-9 3h5v5h-5zm12-12h5v5h-5z" fill="#141512" />
            </g>
          </g>
        )}
        {kind === 'fitness' && (
          <g>
            <circle cx="200" cy="120" r="85" fill="none" stroke="#cb8478" strokeWidth="1" />
            <circle cx="200" cy="120" r="104" fill="none" stroke="#cb8478" strokeDasharray="4 5" />
            <path d="M32 138h55l18-29 23 47 18-26h105l18-28 19 46 19-24h61" fill="none" stroke="#e89989" strokeWidth="2" />
            <g transform="rotate(11 199 120)">
              <rect x="141" y="18" width="116" height="204" rx="20" fill="#141512" stroke="#e89989" strokeWidth="2" />
              <rect x="149" y="26" width="100" height="188" rx="14" fill="#f5f3eb" />
              <rect x="180" y="34" width="38" height="5" rx="2.5" fill="#141512" />
              <text x="160" y="68" fill="#141512" fontFamily="Space Grotesk, sans-serif" fontSize="17" fontWeight="700">Lightwork.</text>
              <rect x="159" y="80" width="80" height="61" rx="7" fill="#edaca0" />
              <path d="M171 129v-14m14 14v-24m14 24v-19m14 19V95m14 34v-27" stroke="#141512" strokeWidth="6" strokeLinecap="round" />
              <path d="M163 155h48m-48 9h32m-32 9h40" stroke="#776c64" strokeWidth="2" strokeLinecap="round" />
              <rect x="159" y="184" width="80" height="19" rx="9.5" fill="#141512" />
            </g>
          </g>
        )}
        {kind === 'booking' && (
          <g>
            <circle cx="195" cy="120" r="91" fill="none" stroke="#a29bbd" strokeDasharray="4 5" />
            <path d="M31 120h338m-174-99v198" stroke="#8f89a0" strokeDasharray="2 6" />
            <g transform="rotate(-7 181 119)">
              <rect x="70" y="51" width="221" height="132" rx="12" fill="#f5f3eb" stroke="#141512" strokeWidth="2" />
              <path d="M70 83h221" stroke="#141512" strokeWidth="2" />
              <circle cx="86" cy="67" r="2.5" fill="#141512" />
              <circle cx="96" cy="67" r="2.5" fill="#141512" />
              <circle cx="106" cy="67" r="2.5" fill="#141512" />
              <text x="122" y="72" fill="#141512" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">DentEase</text>
              <path d="M86 98h188v70H86zm0 23h188m-188 23h188M117 98v70m31-70v70m31-70v70m31-70v70m31-70v70" stroke="#8d8898" fill="none" />
              <rect x="181" y="123" width="27" height="19" rx="4" fill="#bdb7e5" />
              <circle cx="195" cy="132.5" r="3" fill="#141512" />
            </g>
            <rect x="244" y="136" width="107" height="49" rx="10" fill="#bdb7e5" stroke="#141512" strokeWidth="2" />
            <circle cx="265" cy="160.5" r="10" fill="#141512" />
            <path d="m260 160 4 4 6-7" fill="none" stroke="#f5f3eb" strokeWidth="1.5" />
            <text x="281" y="164" fill="#141512" fontFamily="Space Mono, monospace" fontSize="10">BOOKED</text>
          </g>
        )}
      </svg>
    </div>
  )
}
