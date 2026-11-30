import Head from 'next/head';
import Gallery from '../../components/Gallery';
import Info from '../../components/Info';
import styles from '../../styles/Home.module.css';

export default function About() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Anthony Sim | About</title>
        <meta name="description" content="Anthony Sim Portfolio Site" />
        <link rel="icon" href="/AS.png" />
      </Head>
      <main className={styles.main}>
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">Background</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            About <span className="accent-gradient-text">Me</span>
          </h1>
        </div>
        <Info />
        <Gallery />
      </main>
    </div>
  );
}
