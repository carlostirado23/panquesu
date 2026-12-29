import { sedes } from '../data/menu';

export default function Locations() {
  return (
    <section id="sedes" className="bg-crema text-tinta py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
          <h2 className="font-titular text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.95]">
            Nuestras <span className="text-corozo">Sedes</span>
          </h2>
          <p className="font-texto font-medium tracking-[0.22em] text-xs uppercase md:pb-4">
            Cerca de ti
          </p>
        </div>

        {/* Lista */}
        <ul className="border-b-2 border-tinta">
          {sedes.map((sede, i) => (
            <li
              key={sede.nombre}
              className="group grid gap-x-6 gap-y-2 grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1.2fr_1.3fr_1fr] md:items-baseline border-t-2 border-tinta py-6 md:py-8 px-2 md:px-4 transition-colors duration-200 hover:bg-corozo hover:text-mantequilla"
            >
              <span className="font-titular text-xl text-corozo transition-colors duration-200 group-hover:text-queso">
                0{i + 1}
              </span>
              <h3 className="font-titular text-3xl md:text-4xl leading-tight">{sede.nombre}</h3>
              <p className="font-texto text-base md:text-lg col-start-2 md:col-start-auto">{sede.direccion}</p>
              <p className="font-texto text-sm font-medium col-start-2 md:col-start-auto md:text-right">{sede.horario}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
