import Head from 'next/head';
import Cards from '../../components/Cards';
import styles from '../../styles/Home.module.css';

export default function Portfolio() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Anthony Sim | Portfolio</title>
        <meta name="description" content="Anthony Sim Portfolio Site" />
        <link rel="icon" href="/AS.png" />
      </Head>
      <main className={styles.main}>
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">Selected Work</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Pro<span className="accent-gradient-text">jects</span>
          </h1>
        </div>
        <Cards />
      </main>
    </div>
  );
}
