import { Link } from 'react-router-dom';
import { menu, sedes } from '../data/menu';

const panes     = menu.flatMap((c) => c.items.map((i) => i.nombre));
const productos = panes.length;

const stats = [
  [sedes.length, 'Sedes'],
  [productos, 'Productos'],
  ['100%', 'Artesanal'],
];

export default function Hero() {
  return (
    <section id="inicio" className="relative bg-mantequilla text-tinta grain overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-28 md:pt-36 pb-24 md:pb-14 min-h-[calc(100svh-4.5rem)] flex flex-col justify-between gap-12">

        <div>
          <p className="fade-up font-texto font-medium tracking-[0.22em] text-xs md:text-sm uppercase mb-6 md:mb-8">
            Montería, Colombia · Desde el corazón
          </p>

          <h1 className="font-titular">
            <span className="fade-up-2 block text-[clamp(1.75rem,4.2vw,3.75rem)] leading-none">
              Bienvenidos a
            </span>
            <span className="fade-up-2 block text-corozo whitespace-nowrap text-[clamp(2.75rem,14.6vw,12.75rem)] leading-[0.9] -ml-[0.04em] tracking-[-0.02em]">
              Horno Sinú
            </span>
          </h1>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="fade-up-3 md:col-span-6">
            <p className="font-texto text-lg md:text-xl leading-relaxed max-w-xl mb-8">
              Horneado con amor en cada rincón de Montería. La tradición panadera costeña en su forma más deliciosa.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center min-h-[52px] px-8 rounded-full bg-tinta text-mantequilla font-texto font-semibold text-sm tracking-[0.12em] uppercase transition-colors duration-200 hover:bg-corozo"
              >
                Ver Menú
              </Link>
              <a
                href="#sedes"
                className="inline-flex items-center justify-center min-h-[52px] px-8 rounded-full border-2 border-tinta font-texto font-semibold text-sm tracking-[0.12em] uppercase transition-colors duration-200 hover:bg-tinta hover:text-mantequilla"
              >
                Nuestras Sedes
              </a>
            </div>
          </div>

          <dl className="fade-up-4 md:col-span-5 md:col-start-8 grid grid-cols-3 border-t-2 border-tinta">
            {stats.map(([n, l]) => (
              <div key={l} className="pt-4 pr-4">
                <dd className="font-titular text-4xl md:text-5xl leading-none">{n}</dd>
                <dt className="font-texto text-xs tracking-[0.18em] uppercase mt-2">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Cinta con los productos del menú */}
      <div className="marquee bg-corozo text-mantequilla py-4 overflow-hidden" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {panes.map((nombre) => (
                <span key={nombre} className="flex items-center font-titular text-2xl md:text-3xl whitespace-nowrap">
                  <span className="px-6 md:px-8">{nombre}</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-queso" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
