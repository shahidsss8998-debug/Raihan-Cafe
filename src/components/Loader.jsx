import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
    }, 2000); // Hide after 2 seconds (matching the CSS animation duration)
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="loader" className={hidden ? 'hidden' : ''}>
      <div className="logo-text">BREAK TIME</div>
      <div className="tagline">Good Food • Great Taste • Good Time</div>
      <div className="bar">
        <div className="bar-fill"></div>
      </div>
    </div>
  );
}
