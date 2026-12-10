import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import hotelDesk from '../assets/projects/town-hotel/reception.jpg';
import ouchenStorefront from '../assets/projects/ouchen/storefront.webp';
import optiportDashboard from '../assets/projects/optiport-dashboard.jpg';

const featured = [
  {
    id: 'town-hotel-kenitra', image: hotelDesk, background: 'bg-[#c6dcdf]',
    en: 'From the first reservation to the final invoice, follow a stay at the front desk.',
    fr: 'De la réservation à la facture, suivez le séjour d’un client à la réception.',
  },
  {
    id: 'ouchen-store', image: ouchenStorefront, background: 'bg-[#ead3bd]',
    en: 'Explore a perfume boutique, browse fragrance notes and build a shopping bag.',
    fr: 'Parcourez une parfumerie en ligne, découvrez les notes olfactives et composez votre panier.',
  },
  {
    id: 'optiport', image: optiportDashboard, background: 'bg-[#bfc9dc]',
    en: 'Compare ETFs, explore portfolio risk and test a trading strategy in simulation.',
    fr: 'Comparez des ETF, analysez le risque d’un portefeuille et testez une stratégie en simulation.',
  },
];

export default function ProjectOverview({ language, projects }) {
  const french = language === 'fr';
  const list = useRef(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', context => {
      context.add('reveal', cards => {
        gsap.from(cards, { y: 18, opacity: 0.65, duration: 0.6, stagger: 0.08,
          ease: 'power2.out', clearProps: 'transform,opacity' });
      });
      const observer = new IntersectionObserver(entries => {
        const entering = entries.filter(entry => entry.isIntersecting).map(entry => entry.target);
        if (entering.length) context.reveal(entering);
        entering.forEach(card => observer.unobserve(card));
      });
      Array.from(list.current.children).forEach(card => observer.observe(card));
      return () => observer.disconnect();
    });
    return () => motion.revert();
  }, []);
  return (
    <section id="projects" aria-labelledby="projects-overview-heading" className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-14 pt-4 md:px-12">
      <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border pt-7">
        <h2 id="projects-overview-heading" className="font-space text-3xl font-bold tracking-tight sm:text-4xl">
          {french ? 'Mes projets en bref' : 'Projects at a glance'}
        </h2>
        <Link to="/work" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold underline decoration-border underline-offset-4 hover:decoration-orange focus-visible:outline-2 focus-visible:outline-orange">
          {french ? 'Tous les projets' : 'All projects'} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </header>
      <ul ref={list} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map(project => (
          <li key={project.id}>
            <Link to={'/work?project=' + project.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-cardBg transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange">
              <div className={'relative aspect-[16/9] overflow-hidden border-b border-black/10 ' + project.background}>
                <img src={project.image} alt="" loading="lazy" decoding="async"
                  className="absolute left-[6%] top-[11%] w-[88%] origin-top rounded-t-md shadow-[0_8px_24px_#16203033] ring-1 ring-black/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1" />
              </div>
              <div className="flex flex-1 items-start gap-3 p-5">
                <div className="min-w-0 flex-1">
                  <h3 className="font-space text-xl font-bold tracking-tight">{projects[project.id].title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text/75">{project[language]}</p>
                </div>
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-bg transition-colors group-hover:border-orange group-focus-visible:border-orange">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
