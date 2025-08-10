import '../styles/globals.scss';
import { useState, useEffect } from 'react';

export default function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className={`theme-${theme}`}>
      <Component {...pageProps} setTheme={setTheme} theme={theme} />
    </div>
  );
}