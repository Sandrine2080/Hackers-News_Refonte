import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import SearchBar from "./SearchBar";
import HeroNetwork from "./HeroNetwork";
import heroImage from "../assets/images/hero-bg.svg";
import { useMediaQuery } from "../hooks/useMediaQuery";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroBanner() {
  const reduceMotion = useReducedMotion();
  const touchOnly = useMediaQuery("(pointer: coarse)");
  const parallax = !reduceMotion && !touchOnly;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 60, damping: 20, mass: 0.6 });
  const y = useSpring(mouseY, { stiffness: 60, damping: 20, mass: 0.6 });

  const imageX = useTransform(x, [-1, 1], [-12, 12]);
  const imageY = useTransform(y, [-1, 1], [-8, 8]);
  const networkX = useTransform(x, [-1, 1], [-18, 18]);
  const networkY = useTransform(y, [-1, 1], [-12, 12]);
  const haloX = useTransform(x, [-1, 1], [32, -32]);
  const haloY = useTransform(y, [-1, 1], [22, -22]);

  const handlePointerMove = (event) => {
    if (!parallax) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    mouseY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };
  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div className="hero__image" style={{ backgroundImage: `url(${heroImage})`, x: imageX, y: imageY }} />
      <div className="hero__overlay" />
      <motion.div className="hero__halos" style={{ x: haloX, y: haloY }} aria-hidden="true">
        <span className="hero__halo hero__halo--a" />
        <span className="hero__halo hero__halo--b" />
      </motion.div>
      <motion.div className="hero__network" style={{ x: networkX, y: networkY }}>
        <HeroNetwork />
      </motion.div>

      <motion.div className="container hero__content" variants={container} initial="hidden" animate="visible">
        <motion.span className="hero__pill" variants={item}>
          Le hub de l'innovation
        </motion.span>
        <motion.h1 id="hero-title" className="hero__title" variants={item}>
          Là où les idées tech deviennent des projets.
        </motion.h1>
        <motion.p className="hero__description" variants={item}>
          Découvrez des projets innovants, échangez avec des passionnés de technologie et partagez vos idées avec une
          communauté de créateurs.
        </motion.p>
        <motion.div className="hero__search" variants={item}>
          <SearchBar />
        </motion.div>
      </motion.div>
    </section>
  );
}
