# Motion System — Calm Functional Interactivity (`motion.ts` & `motion.css`)

Implemented cleanly with GSAP `3.15.1` (`ScrollTrigger`, `Flip`) and Astro View Transitions:
1. **Immediate Text Visibility:** Removed all `opacity: 0` scroll fade-in traps and hero word-bounce animations so scholarly prose and bibliographies are immediately crisp and readable on load and scroll.
2. **GSAP `Flip` Publication Archive (`ResearchView`):** Interactive category filtering and real-time search across all `77` articles + accessible `BibTeX` clipboard copy (`aria-live` status updates).
3. **Scroll Progress Indicators:** Functional vertical Cobalt axis on `ExperienceView` (`[data-gsap="spine-progress"]`) and top reading progress line on `ProjectDetailView` (`[data-gsap="read-progress"]`).
4. **Reduced Motion Respect:** Under `prefers-reduced-motion: reduce`, GSAP animations do not initialize, `.has-motion` is omitted, crystal 3D rotation pauses statically with accessible track tabs intact, and CSS transitions disable cleanly.
