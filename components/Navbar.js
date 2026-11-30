import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { FaMoon } from 'react-icons/fa';
import { FiSun, FiMenu, FiX } from 'react-icons/fi';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-50 site-nav">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center font-mono text-base sm:text-lg font-semibold tracking-tight"
        >
          <span className="text-blue-600 dark:text-blue-400">&lt;</span>
          <span className="mx-1">AnthonySim</span>
          <span className="text-blue-600 dark:text-blue-400">/&gt;</span>
        </Link>

        {/* Desktop links + theme toggle */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pl-3">
            <button
              aria-label="Toggle Dark Mode"
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
            >
              {/* CSS picks the icon so server and client markup always match */}
              <FiSun className="hidden dark:block text-lg" />
              <FaMoon className="block dark:hidden text-sm" />
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center space-x-2 md:hidden">
          <button
            aria-label="Toggle Dark Mode"
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
          >
            <FiSun className="hidden dark:block text-lg" />
            <FaMoon className="block dark:hidden text-sm" />
          </button>
          <button
            aria-label="Toggle Navigation Menu"
            type="button"
            className="icon-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 px-6 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
