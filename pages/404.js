import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function NotFound() {
  return (
    <div className={`${styles.container} flex-grow flex items-center`}>
      <Head>
        <title>Anthony Sim | 404</title>
        <link rel="icon" href="/AS.png" />
      </Head>
      <main className={styles.main}>
        <div className="surface-card p-10 max-w-md w-full text-center">
          <span className="section-eyebrow mb-4">Error 404</span>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Page Not <span className="accent-gradient-text">Found</span>
          </h1>
          <p className="mt-3 text-secondary text-sm">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-6">
            <Link href="/" className="btn-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
