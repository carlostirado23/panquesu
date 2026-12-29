const features = [
  ['Pan fresco cada mañana', 'Horneamos desde las 5am'],
  ['Bebidas artesanales',    'Preparadas al momento'],
  ['Tortas personalizadas',  'Para ocasiones especiales'],
  ['Sabor costeño',          'Tradición y modernidad'],
];

export default function About() {
  return (
    <section id="nosotros" className="bg-tinta text-mantequilla py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid gap-14 md:grid-cols-12">

        {/* Texto */}
        <div className="md:col-span-7">
          <p className="font-texto font-medium tracking-[0.22em] text-xs uppercase text-queso mb-6">
            Nuestra historia
          </p>
          <h2 className="font-titular text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.95] mb-10">
            El sabor de <br />
            <span className="text-queso">Montería</span>
          </h2>
          <div className="font-texto text-lg leading-relaxed max-w-xl space-y-5">
            <p>
              Horno Sinú nació con la misión de llevar el pan artesanal más delicioso a cada barrio de Montería.
              Con ingredientes frescos y recetas que mezclan la tradición costeña con la innovación panadera,
              cada producto es una experiencia única.
            </p>
            <p>
              Hoy contamos con 4 sedes atendiendo con la misma calidez y calidad que nos caracteriza desde el primer día.
            </p>
          </div>
        </div>

        {/* Lo que hacemos */}
        <ol className="md:col-span-5 md:self-end border-b border-mantequilla/25">
          {features.map(([title, desc], i) => (
            <li
              key={title}
              className="grid grid-cols-[3rem_1fr] gap-x-4 items-baseline py-6 border-t border-mantequilla/25"
            >
              <span className="font-titular text-xl text-queso">0{i + 1}</span>
              <div>
                <h3 className="font-titular text-2xl leading-tight mb-1">{title}</h3>
                <p className="font-texto text-sm text-mantequilla/80">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
