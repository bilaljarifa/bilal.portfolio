import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './AnimatedCat.css';

export default function AnimatedCat() {
  const cat = useRef(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const idle = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: 'sine.inOut' } });
      idle.fromTo('.footer-cat__tail', { rotation: -5, svgOrigin: '89 133' },
        { rotation: 5, duration: 1.6, repeat: 5, yoyo: true }, 0)
        .to('.footer-cat__head', { rotation: -5, svgOrigin: '66 89', duration: 0.7 }, 3)
        .to('.footer-cat__head', { rotation: 0, duration: 1 }, 4.5)
        .to('.footer-cat__eyes', { scaleY: 0.08, transformOrigin: '50% 50%', duration: 0.09, repeat: 1, yoyo: true }, 2.4)
        .to('.footer-cat__eyes', { scaleY: 0.08, duration: 0.1, repeat: 1, yoyo: true }, 7.2);

      const observer = new IntersectionObserver(([entry]) => idle.paused(!entry.isIntersecting));
      observer.observe(cat.current);
      return () => observer.disconnect();
    }, cat);
    return () => motion.revert();
  }, []);

  return (
    <svg ref={cat} className="footer-cat" viewBox="0 0 148 148" aria-hidden="true" focusable="false">
      <ellipse cx="76" cy="143" rx="51" ry="3" fill="currentColor" opacity=".15" />

      <g className="footer-cat__tail" fill="none" strokeLinecap="round">
        <path d="M89 133 C122 139 137 120 134 102 C132 90 122 85 125 74 Q127 67 133 69"
          stroke="var(--cat-edge)" strokeWidth="13" />
        <path d="M89 133 C122 139 137 120 134 102 C132 90 122 85 125 74 Q127 67 133 69"
          stroke="#353540" strokeWidth="10" />
        <path d="M125 74 Q127 67 133 69" stroke="#efdfc7" strokeWidth="10" />
      </g>

      <path d="M45 80 Q36 92 39 107 C27 113 23 125 27 135 Q29 142 39 142 H94
        Q110 142 108 127 Q107 114 96 104 Q96 88 84 77 Z"
        fill="#353540" stroke="var(--cat-edge)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M44 92 Q49 107 59 112 L62 106 L68 114 Q80 106 84 92 Q66 100 44 92Z" fill="#edddc6" />
      <g fill="none" stroke="#22232d" strokeWidth="2.4" strokeLinecap="round">
        <path d="M38 116 Q47 114 48 129 M53 115 L54 136 M73 116 L72 136 M88 118 Q83 124 85 134" />
      </g>
      <path d="M45 137 Q48 130 55 132 Q63 132 63 141 Q57 144 45 142Z M68 139 Q68 131 77 132 Q85 132 86 141 Q78 144 68 142Z" fill="#f2e4d1" />
      <path d="M51 141 L52 138 M74 141 L75 138" stroke="#b9a58f" strokeWidth="1.5" strokeLinecap="round" />

      <g className="footer-cat__head" strokeLinejoin="round">
        <path d="M35 48 Q35 32 31 15 Q30 10 35 12 Q47 17 57 29 Q69 25 79 29
          Q89 20 99 15 Q104 13 103 19 L99 47 Q107 59 103 71 L107 72 L101 78
          Q93 91 71 93 Q48 94 34 81 L26 76 L31 74 Q24 61 35 48Z"
          fill="#34343f" stroke="var(--cat-edge)" strokeWidth="2" />
        <path d="M38 22 Q46 27 50 33 L39 39Z M86 33 Q91 26 97 24 L94 39Z" fill="#cb958e" />
        <path d="M39 48 Q46 36 58 35 M66 32 L63 39 M72 32 L70 37" fill="none" stroke="#50505b" strokeWidth="2.2" strokeLinecap="round" />
        <g className="footer-cat__eyes">
          <path d="M39 56 Q45 47 55 52 Q60 56 55 62 Q46 67 39 56Z M71 55 Q79 46 88 51 Q94 55 88 61 Q80 66 71 55Z" fill="#e5bc66" />
          <g fill="#252330"><ellipse cx="47.5" cy="56.5" rx="3.3" ry="5.7" /><ellipse cx="80" cy="55.5" rx="3.3" ry="5.7" /></g>
          <g fill="#fff7db"><circle cx="46.1" cy="54.2" r="1.5" /><circle cx="78.7" cy="53.2" r="1.5" /></g>
        </g>
        <path d="M60 64 Q63 60 65 64 Q67 69 75 69 Q83 71 78 76 Q72 83 64 79 Q56 83 48 77 Q42 71 50 69 Q58 69 60 64Z" fill="#e9d9c5" />
        <path d="M59 67 Q63 65 67 67 Q66 70 63 71 Q60 70 59 67Z" fill="#a96864" />
        <path d="M63 71 L63 73 Q60 76 57 74 M63 73 Q66 76 69 73" fill="none" stroke="#5c4847" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M47 69 Q32 64 19 65 M46 73 Q32 72 22 76 M81 67 Q98 61 111 62 M82 71 Q99 68 112 71"
          fill="none" stroke="var(--cat-whisker)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M43 84 Q64 94 88 82 L84 90 Q73 94 60 103 L50 92 Q45 90 43 84Z" fill="#ee713f" />
        <path d="M47 88 Q62 95 78 89" fill="none" stroke="#a34b30" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}
