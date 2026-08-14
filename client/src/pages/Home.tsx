// Saffron Atelier reminder: editorial Indian luxury, tactile heritage, ivory space, deep navy type, restrained saffron/green, and slow physical motion.
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, CircleDot, Feather, Sparkles } from "lucide-react";
import { useRef } from "react";

const ASSETS = {
  dawn: "/manus-storage/infyskill-dawn-silk_c0d144c1.jpg",
  qutub: "/manus-storage/infyskill-qutub-minar_1e560d92.jpg",
  gate: "/manus-storage/infyskill-india-gate_291f9750.jpg",
  future: "/manus-storage/infyskill-future_3e95c900.jpg",
  logo: "/manus-storage/infyskill-mark-clean_34f84b33.png",
};

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.9, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SceneTag({ index, label, light = false }: { index: string; label: string; light?: boolean }) {
  return (
    <div className={`scene-tag ${light ? "scene-tag-light" : ""}`}>
      <span>{index}</span><i /> <span>{label}</span>
    </div>
  );
}

function Chakra({ size = "md", faded = false }: { size?: "sm" | "md" | "lg"; faded?: boolean }) {
  return <div aria-hidden="true" className={`chakra chakra-${size} ${faded ? "chakra-faded" : ""}`}><CircleDot /><span className="chakra-ring" /></div>;
}

export default function Home() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const ribbonY = useTransform(scrollYProgress, [0, 1], ["-4%", "16%"]);

  return (
    <main ref={ref} className="experience">
      <div className="grain" aria-hidden="true" />
      <motion.div className="progress-line" style={{ scaleY: scrollYProgress }} aria-hidden="true" />

      <section className="hero scene" id="opening">
        <div className="hero-glow" />
        <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
        <div className="hero-video-bg" aria-hidden="true">
          <video className="hero-video" src="/manus-storage/indi2_cc5a03ff.mp4" autoPlay loop muted playsInline preload="auto" />
        </div>
        <div className="hero-copy">
          <Reveal><img src={ASSETS.logo} className="brand-logo" alt="InfySkill Software Solutions logo" /></Reveal>
          <Reveal delay={0.12}><p className="brand-wordmark">INFYSKILL <span>Software Solutions</span></p></Reveal>
        </div>
        <div className="scroll-cue"><span>Scroll to enter</span><ArrowDown size={15} strokeWidth={1.5} /></div>
        <div className="hero-stamp">15 <span>AUG</span> 2026</div>
      </section>

      <section className="sunrise scene" id="freedom">
        <div className="scene-image dawn-image" style={{ backgroundImage: `url(${ASSETS.dawn})` }} />
        <div className="scene-overlay" />
        <div className="scene-content freedom-copy">
          <SceneTag index="01" label="THE SPIRIT OF FREEDOM" />
          <Reveal><h1>The spirit of<br /><em>freedom</em> lives<br />within us.</h1></Reveal>
          <Reveal delay={0.18}><p className="lede">A quiet inheritance. A living promise. A country always becoming.</p></Reveal>
        </div>
        <Chakra size="lg" faded />
        <div className="dove" aria-hidden="true"><Feather size={56} strokeWidth={0.8} /></div>
      </section>

      <section className="unity scene" id="unity">
        <div className="unity-ambient" />
        <div className="scene-content unity-copy">
          <SceneTag index="02" label="PEACE · COURAGE · UNITY" />
          <Reveal><p className="quote-mark">“</p><h2>A legacy of<br /><span>courage</span> and unity.</h2></Reveal>
          <Reveal delay={0.16}><p className="lede">Different voices, one heartbeat. The strength to move forward, together.</p></Reveal>
        </div>
        <div className="unity-sun" /><div className="particle-field" aria-hidden="true" />
      </section>

      <section className="heritage scene" id="heritage">
        <div className="heritage-image" style={{ backgroundImage: `url(${ASSETS.qutub})` }} />
        <div className="heritage-wash" />
        <div className="scene-content heritage-copy">
          <SceneTag index="03" label="INDIAN HERITAGE" light />
          <Reveal><h2>From our heritage,<br /><em>we draw strength.</em></h2></Reveal>
          <Reveal delay={0.16}><p className="lede light-lede">Every foundation carries a memory. Every memory can shape a future.</p></Reveal>
        </div>
        <div className="heritage-caption">QUTUB MINAR <span>DELHI · INDIA</span></div>
      </section>

      <section className="gate scene" id="future">
        <div className="gate-image" style={{ backgroundImage: `url(${ASSETS.gate})` }} />
        <div className="gate-wash" />
        <div className="scene-content gate-copy">
          <SceneTag index="04" label="THE NEXT CHAPTER" />
          <Reveal><h2>From our dreams,<br /><em>we build the future.</em></h2></Reveal>
          <Reveal delay={0.16}><p className="lede">With purpose in our hands and possibility on the horizon.</p></Reveal>
        </div>
        <div className="heritage-caption gate-caption">INDIA GATE <span>NEW DELHI · INDIA</span></div>
      </section>

      <section className="innovation scene" id="innovation">
        <div className="innovation-image" style={{ backgroundImage: `url(${ASSETS.future})` }} />
        <div className="innovation-wash" />
        <div className="scene-content innovation-copy">
          <SceneTag index="05" label="INDIA'S FUTURE" />
          <Reveal><h2>United by diversity.<br /><em>Driven by purpose.</em></h2></Reveal>
          <Reveal delay={0.14}><p className="lede">We write, learn, design and build with the conviction that technology should widen possibility.</p></Reveal>
          <Reveal delay={0.24}><div className="innovation-note"><Sparkles size={16} /><span>Education · engineering · imagination</span></div></Reveal>
        </div>
      </section>

      <section className="chakra-section scene" id="chakra">
        <div className="chakra-light" />
        <div className="chakra-stage"><Chakra size="lg" /><div className="chakra-orbit" /></div>
        <div className="scene-content chakra-copy">
          <SceneTag index="06" label="A SHARED RESPONSIBILITY" />
          <Reveal><h2>Freedom is our legacy.<br /><em>Progress is our responsibility.</em></h2></Reveal>
          <Reveal delay={0.18}><p className="lede">The future is not something we inherit. It is something we choose to make.</p></Reveal>
        </div>
      </section>

      <section className="greeting scene" id="greeting">
        <div className="greeting-frame" />
        <div className="scene-content greeting-copy">
          <SceneTag index="07" label="15TH AUGUST" />
          <Reveal><p className="greeting-kicker">A DAY TO REMEMBER</p><h2>Happy<br /><span>Independence</span><br />Day</h2></Reveal>
          <Reveal delay={0.16}><p className="date-line">15 · 08 · 2026</p></Reveal>
          <Chakra size="sm" />
        </div>
      </section>

      <section className="closing scene" id="closing">
        <div className="closing-light" />
        <div className="scene-content closing-copy">
          <Reveal><img src={ASSETS.logo} className="brand-logo closing-logo" alt="InfySkill Software Solutions logo" /></Reveal>
          <Reveal delay={0.12}><p className="brand-wordmark">INFYSKILL <span>Software Solutions</span></p></Reveal>
          <Reveal delay={0.22}><h3>InfySkill Software Solutions<br />wishes you a very<br /><em>Happy Independence Day.</em></h3></Reveal>
          <Reveal delay={0.34}><a className="brand-link" href="#opening">Return to the beginning <ArrowUpRight size={15} /></a></Reveal>
        </div>
        <div className="final-line">Proud to be Indian. <span>Proud to build the future.</span></div>
        <p className="footer-mark">© 2026 INFYSKILL SOFTWARE SOLUTIONS · MADE WITH PURPOSE IN INDIA</p>
      </section>
    </main>
  );
}
