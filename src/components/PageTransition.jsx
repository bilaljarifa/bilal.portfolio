import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { LazyMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../motion/scroll';

const loadFeatures = () => import('./motionFeatures').then(module => module.default);

const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
const subscribe = notify => {
  preference.addEventListener('change', notify);
  return () => preference.removeEventListener('change', notify);
};

export default function PageTransition({ children, language }) {
  const { pathname, search } = useLocation();
  const root = useRef(null);
  const reduced = useSyncExternalStore(subscribe, () => preference.matches);

  useLayoutEffect(() => {
    if (reduced) return;
    const scope = gsap.context(context => {
      const sections = root.current.querySelectorAll('[data-reveal]');
      if (!sections.length) return;
      context.add('reveal', elements => {
        gsap.from(elements, { y: 16, opacity: 0.72, duration: 0.55,
          stagger: 0.055, ease: 'power3.out', clearProps: 'transform,opacity' });
      });
      ScrollTrigger.batch(sections, { start: 'top 98%', once: true, onEnter: context.reveal });
    }, root);
    return () => scope.revert();
  }, [pathname, search, language, reduced]);

  if (pathname === '/') return <div ref={root}>{children}</div>;

  return <LazyMotion features={loadFeatures} strict>
    <m.div ref={root} key={pathname} initial={reduced ? false : { opacity: 0.8, y: 6 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  </LazyMotion>;
}
