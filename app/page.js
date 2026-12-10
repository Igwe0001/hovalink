"use client";
import { useRef } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "framer-motion";

const EMAIL = "hovalink@gmail.com";
const MAIL = `mailto:${EMAIL}?subject=Hello%20Hovalink`;

const stagger = { show: { transition: { staggerChildren: 0.12 } } };
const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Block({ id, className = "", children }) {
  return (
    <section id={id} className={`block ${className}`}>
      <motion.span
        className="node"
        initial={{ scale: 0.6, backgroundColor: "#cfd8e3" }}
        whileInView={{ scale: 1, backgroundColor: "#00B8C4" }}
        viewport={{ margin: "-35% 0px -55% 0px" }}
        transition={{ duration: 0.4 }}
      />
      {children}
    </section>
  );
}

function Arcs() {
  const arc = (r) => {
    const d = 0.707 * r;
    return `M${60 - d} ${100 - d} A${r} ${r} 0 0 1 ${60 + d} ${100 - d}`;
  };
  return (
    <svg className="arcs" viewBox="0 0 120 110" aria-hidden="true">
      {[70, 48, 26].map((r, i) => (
        <motion.path
          key={r}
          d={arc(r)}
          fill="none"
          stroke="#00B8C4"
          strokeWidth="9"
          strokeLinecap="round"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: (2 - i) * 0.3 }}
        />
      ))}
      <circle cx="60" cy="100" r="8" fill="#00B8C4" />
    </svg>
  );
}

export default function Home() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.4", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <MotionConfig reducedMotion="user">
      <nav>
        <img src="/logo.png" alt="Hovalink" className="logo" />
        <a className="btn" href={MAIL}>Email us</a>
      </nav>

      <main ref={ref}>
        <div className="rail" aria-hidden="true" />
        <motion.div className="fill" style={{ scaleY }} aria-hidden="true" />

        <Block className="hero">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.h1 variants={rise}>Connecting people, connecting places.</motion.h1>
            <motion.p variants={rise}>
              Hovalink brings reliable Starlink satellite internet to places where people gather
              and good coverage is hard to find. We are starting at St. Michael&rsquo;s Market, Aba.
            </motion.p>
            <motion.a variants={rise} className="btn" href={MAIL}>Email us</motion.a>
          </motion.div>
          <Arcs />
        </Block>

        <Block id="about">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
            <motion.h2 variants={rise}>Good internet should reach every busy place.</motion.h2>
            <motion.p variants={rise}>
              Too many markets, streets and communities still struggle to get online. Hovalink
              sets up Starlink connections so people in these places can browse, work, sell and
              stay in touch. Starlink is where we begin, and we may use other connection devices
              as we grow.
            </motion.p>
          </motion.div>
        </Block>

        <Block id="first-location">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
            <motion.h2 variants={rise}>Our first connection: St. Michael&rsquo;s Market, Aba.</motion.h2>
            <motion.p variants={rise}>
              This is where Hovalink starts. We are bringing the market online first, then taking
              what we learn to the next place.
            </motion.p>
          </motion.div>
        </Block>

        <Block id="coming-soon">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <motion.h2 variants={rise}>What&rsquo;s coming next.</motion.h2>
            <motion.ul variants={stagger} className="soon">
              <motion.li variants={rise}>
                <b>Networking equipment</b>
                <span className="d">Routers and other parts for your own connection.</span>
                <span className="chip">Coming soon</span>
              </motion.li>
              <motion.li variants={rise}>
                <b>Installation help</b>
                <span className="d">Support to set up your own Starlink connection.</span>
                <span className="chip">Coming soon</span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </Block>

        <Block id="contact">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
            <motion.h2 variants={rise}>Want Hovalink in your area?</motion.h2>
            <motion.p variants={rise} style={{ marginBottom: 24 }}>
              Send us an email and we will get back to you.
            </motion.p>
            <motion.a variants={rise} className="mail" href={MAIL}>{EMAIL}</motion.a>
          </motion.div>
        </Block>
      </main>

      <footer>&copy; {new Date().getFullYear()} Hovalink. Aba, Abia State, Nigeria.</footer>
    </MotionConfig>
  );
}
