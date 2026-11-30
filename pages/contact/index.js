import Head from 'next/head';
import { Fade } from 'react-awesome-reveal';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { AiOutlineMail } from 'react-icons/ai';
import styles from '../../styles/Home.module.css';

export default function Contact() {
  return (
    <div className={`${styles.container} flex-grow flex items-center`}>
      <Head>
        <title>Anthony Sim | Contact</title>
        <meta name="description" content="Anthony Sim Portfolio Site" />
        <link rel="icon" href="/AS.png" />
      </Head>
      <main className={styles.main}>
        <Fade triggerOnce duration={800}>
          <div className="surface-card p-8 sm:p-12 max-w-xl w-full text-center">
            <span className="section-eyebrow mb-4">Contact</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Get In <span className="accent-gradient-text">Touch</span>
            </h1>
            <p className="mt-4 text-secondary leading-relaxed">
              Have a question, opportunity, or just want to say hello? Feel free to reach out anytime.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="mailto:anthonyysim@gmail.com"
                className="btn-primary w-full sm:w-auto"
              >
                <AiOutlineMail className="text-lg" />
                <span>anthonyysim@gmail.com</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 flex items-center justify-center space-x-3">
              <a
                target="_blank"
                rel="noreferrer"
                href="https://github.com/anthonysim"
                className="btn-secondary text-sm py-2 px-4"
              >
                <FaGithub className="text-base" />
                <span>GitHub</span>
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.linkedin.com/in/sim-anthony"
                className="btn-secondary text-sm py-2 px-4"
              >
                <FaLinkedin className="text-base" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </Fade>
      </main>
    </div>
  );
}
