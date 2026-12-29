import { sedes } from '../data/menu';
import { WA_NUMBER } from '../config';

export default function Footer() {
  return (
    <footer id="contacto" className="bg-corozo text-mantequilla pt-16 md:pt-20 overflow-hidden">
      <div className="max-w-7xl px-5 md:px-8 mx-auto">
        <div className="grid gap-12 md:grid-cols-12">

          {/* Marca */}
          <div className="md:col-span-4">
            <p className="font-texto font-medium tracking-[0.22em] text-xs uppercase text-queso mb-4">Horno Sinú</p>
            <p className="font-texto text-base leading-relaxed max-w-xs">
              La mejor panadería artesanal de Montería, Colombia. Horneado con amor desde el corazón
              costeño.
            </p>
          </div>

          {/* Sedes */}
          <div className="md:col-span-4">
            <h3 className="font-texto font-medium tracking-[0.22em] text-xs uppercase text-queso mb-4">Sedes</h3>
            <ul className="space-y-2 font-texto text-base">
              {sedes.map((s) => (
                <li key={s.nombre}>{s.direccion}</li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="md:col-span-4">
            <h3 className="font-texto font-medium tracking-[0.22em] text-xs uppercase text-queso mb-4">Contacto</h3>
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="group block mb-4"
            >
              <span className="block font-texto text-sm">WhatsApp</span>
              <span className="font-titular text-3xl md:text-4xl underline decoration-2 underline-offset-8 decoration-mantequilla/40 transition-colors group-hover:decoration-queso group-hover:text-queso">
                +57 301 332 5096
              </span>
            </a>
            <p className="font-texto text-base">Montería · Córdoba, Colombia</p>
          </div>
        </div>

        {/* Marca gigante */}
        <p
          aria-hidden="true"
          className="font-titular whitespace-nowrap text-[clamp(2.75rem,14.6vw,12.75rem)] leading-[0.9] tracking-[-0.02em] -ml-[0.04em] mt-14 md:mt-20 text-tinta/25 select-none"
        >
          Horno Sinú
        </p>

        {/* Pie */}
        <div className="flex flex-col items-start justify-between gap-2 pt-6 pb-24 border-t border-mantequilla/30 sm:flex-row sm:items-center sm:pb-6 sm:pr-44 font-texto text-sm">
          <p>© {new Date().getFullYear()} Horno Sinú · Todos los derechos reservados</p>
          <p>
            Hecho por{' '}
            <a
              href="https://www.instagram.com/carlosmariotirado/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-queso"
            >
              Carlos Tirado
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
