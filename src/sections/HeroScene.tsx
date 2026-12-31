/** Late light through a branch: one continuous gradient, a diffused glow and grain. The leaves cast their own shadows, in WebGL. */
export default function HeroScene() {
  return (
    <div aria-hidden="true" className="absolute! inset-0 z-0! overflow-hidden bg-[linear-gradient(to_bottom,var(--color-sky),#f8d6bd_38%,#f4b89a_72%,var(--color-tide))]">
      <div data-glow className="absolute top-[34%] left-[78%] size-[max(92vw,120vh)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,#fbc15c,#fbc56ccc_24%,#fbca7f73_50%,#fbd08f26_76%,transparent)]" />
      <div className="absolute -bottom-[30%] -left-[18%] size-[max(64vw,80vh)] rounded-full bg-[radial-gradient(closest-side,#e4826e8c,#e4826e40_52%,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--color-tide)_18%,transparent)_35%,color-mix(in_srgb,var(--color-tide)_55%,transparent)_68%,var(--color-tide))]" />
      <div className="grain absolute inset-0" />
    </div>
  )
}
