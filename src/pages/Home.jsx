import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../motion/scroll';
import { FaReact, FaNodeJs, FaPython, FaLaravel } from 'react-icons/fa6';
import { SiFastapi, SiMongodb } from 'react-icons/si';
import profilePhoto from '../../images/profile.png';
import ResumeLink from '../components/ResumeLink';
import './Home.css';

const technologies = [
  { name: 'React', icon: FaReact, color: 'text-[#61DAFB]' },
  { name: 'Node.js', icon: FaNodeJs, color: 'text-[#339933]' },
  { name: 'Python', icon: FaPython, color: 'text-[#3776AB]' },
  { name: 'FastAPI', icon: SiFastapi, color: 'text-[#009688]' },
  { name: 'Laravel', icon: FaLaravel, color: 'text-[#FF2D20]' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-[#47A248]' },
];

const Hero = ({ copy, hire }) => {
  const hero = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const track = hero.current.querySelector('.home-tech-track');
      const visibility = ScrollTrigger.create({ trigger: track, start: 'top bottom', end: 'bottom top',
        onToggle: trigger => { track.style.animationPlayState = trigger.isActive ? 'running' : 'paused'; },
      });
      track.style.animationPlayState = visibility.isActive ? 'running' : 'paused';
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.from('.hero-line', { yPercent: 82, duration: 0.68, stagger: 0.095, clearProps: 'transform' })
        .from('.hero-byline, .hero-description, .hero-actions', {
          opacity: 0.64, y: 7, duration: 0.45, stagger: 0.065, clearProps: 'opacity,transform',
        }, 0)
        .from('.hero-frame', { rotation: -16, opacity: 0.25, duration: 1.15, clearProps: 'opacity,transform' }, 0);
      return () => track.style.removeProperty('animation-play-state');
    }, hero);
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const depth = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
        trigger: hero.current, start: 'top top', end: 'bottom top', scrub: 0.4,
      } });
      depth.to('.hero-portrait-inner', { y: 14 }, 0)
        .to('.hero-hatching', { y: -12, x: -5 }, 0);
    }, hero);
    return () => media.revert();
  }, []);

  const badges = technologies.map(({ name, icon: Icon, color }) => (
    <li
      key={name}
      className="group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-border px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-orange hover:bg-cardBg hover:text-text"
    >
      <Icon aria-hidden="true" className={`text-lg ${color} motion-safe:transition-transform motion-safe:group-hover:scale-110`} />
      {name}
    </li>
  ));

  return (
    <section ref={hero} className="portfolio-hero mx-auto max-w-7xl px-6 md:px-12">
      <p className="hero-byline"><span>{copy.greeting}</span> <strong>Bilal Jarifa.</strong></p>
      <div className="hero-copy min-w-0">
        <h1 className="hero-headline font-space font-bold" aria-label={copy.headline.join(' ')}>
          {copy.headline.map((line, index) => <span key={index} className="hero-mask" aria-hidden="true">
            <span className={'hero-line' + (index === 0 ? ' text-orange' : '')}>{line}</span>
          </span>)}
        </h1>

        <p className="hero-description mt-6 max-w-xl text-base leading-relaxed text-text/80">{copy.description}</p>

        <div className="home-tech-window mt-6 max-w-lg">
          <div className="home-tech-track">
            <ul className="home-tech-list flex flex-wrap gap-3 py-1">
              {badges}
            </ul>
            <ul className="home-tech-list home-tech-copy hidden gap-3 py-1" aria-hidden="true">
              {badges}
            </ul>
          </div>
        </div>

        <div className="hero-actions flex flex-wrap gap-3 mt-7">
          <Link
            to="/work"
            className="px-7 py-3 rounded-full bg-orange text-white font-semibold text-sm hover:bg-orange/90 transition-colors"
          >
            {copy.viewWork} <span aria-hidden="true">↗</span>
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3 rounded-full border-[1.5px] border-border text-sm font-semibold text-text hover:bg-text hover:text-bg transition-colors"
          >
            {hire}
          </Link>
          <ResumeLink label={copy.downloadCv} />
        </div>
      </div>

      <div className="hero-portrait">
        <span className="hero-hatching" aria-hidden="true" />
        <div className="hero-frame" aria-hidden="true" />
        <div className="hero-photo">
          <img className="hero-portrait-inner" src={profilePhoto} alt="Bilal Jarifa" width="690" height="690" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
