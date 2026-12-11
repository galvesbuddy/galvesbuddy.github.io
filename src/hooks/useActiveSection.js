import { useEffect, useState } from 'react';
import { navigation } from '../data/portfolio.js';

export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    let frame;
    function update() {
      const current = navigation.findLast(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.3;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActiveSection(atBottom ? navigation.at(-1).id : current?.id || 'overview');
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return activeSection;
}
