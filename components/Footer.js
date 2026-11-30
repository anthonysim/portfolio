import styles from '../styles/Home.module.css';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { AiOutlineMail } from 'react-icons/ai';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Anthony Sim &middot; Forgetful SE
        </p>
        <div className="flex items-center space-x-2">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://github.com/anthonysim"
            aria-label="GitHub"
            className="icon-btn icon-btn-sm text-base"
          >
            <FaGithub />
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.linkedin.com/in/sim-anthony"
            aria-label="LinkedIn"
            className="icon-btn icon-btn-sm text-base"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:anthonyysim@gmail.com"
            aria-label="Email"
            className="icon-btn icon-btn-sm text-base"
          >
            <AiOutlineMail />
          </a>
        </div>
      </div>
    </footer>
  );
}
