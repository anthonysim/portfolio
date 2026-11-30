import Background from './Background';
import { Fade } from 'react-awesome-reveal';
import { FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';
import styles from '../styles/Intro.module.css';

export default function Intro() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <Fade triggerOnce duration={800}>
          <div className="mb-6">
            <span className="section-eyebrow">Software Engineer</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Anthony <span className="accent-gradient-text">Sim</span>
          </h1>
        </Fade>

        <Fade triggerOnce direction="up" duration={700} delay={200}>
          <p className="mt-5 text-lg sm:text-xl text-secondary max-w-xl mx-auto leading-relaxed">
            Full-stack engineer building clean, scalable web applications with modern JavaScript, React, and Next.js.
          </p>
        </Fade>

        <Fade triggerOnce direction="up" duration={700} delay={350}>
          <div className={styles.actions}>
            <a
              className="btn-primary"
              target="_blank"
              rel="noreferrer"
              href="https://drive.google.com/file/d/1MJ8GeGwLb-0uwPI5lpLQwQM1ilE39goE/view?usp=sharing"
            >
              <FaFileAlt className="text-sm" />
              <span>Resume</span>
            </a>
            <a
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
              href="https://github.com/anthonysim"
            >
              <FaGithub className="text-base" />
              <span>GitHub</span>
            </a>
            <a
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
              href="https://www.linkedin.com/in/sim-anthony/"
            >
              <FaLinkedin className="text-base" />
              <span>LinkedIn</span>
            </a>
          </div>
        </Fade>
      </div>
      <Background />
    </section>
  );
}
