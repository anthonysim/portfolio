import Head from 'next/head';
import { ThemeProvider } from 'next-themes';
import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="flex flex-col min-h-screen">
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <Navbar />
        <div className="flex-grow flex flex-col">
          <Component {...pageProps} />
        </div>
        <ScrollToTop />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default MyApp;
