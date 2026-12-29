import { useState } from 'react';
import { menu } from '../data/menu';
import ProductCard from './ProductCard';
import Modal from './Modal';

export default function Menu() {
  const [activa, setActiva] = useState('Todos');
  const [modal, setModal]   = useState(null);

  const categorias = ['Todos', ...menu.map(c => c.categoria)];
  const visibles   = activa === 'Todos' ? menu : menu.filter(c => c.categoria === activa);

  return (
    <section id="menu" className="bg-crema text-tinta pt-12 md:pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
          <h1 className="fade-up font-titular text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.95]">
            Nuestro <span className="text-corozo">Menú</span>
          </h1>
          <p className="fade-up-2 font-texto font-medium tracking-[0.22em] text-xs uppercase md:pb-4">
            Lo mejor de la panadería
          </p>
        </div>
      </div>

      {/* Filtro por categoría */}
      <div className="sticky top-[68px] z-30 bg-crema/95 backdrop-blur border-y-2 border-tinta">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-3 flex gap-2 overflow-x-auto">
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => setActiva(cat)}
              aria-pressed={activa === cat}
              className={`tab-btn shrink-0 min-h-[44px] px-5 rounded-full border-2 border-tinta font-texto font-semibold text-sm tracking-[0.08em] uppercase
                ${activa === cat
                  ? 'bg-tinta text-mantequilla'
                  : 'text-tinta hover:bg-mantequilla'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Carta */}
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {visibles.map(cat => (
          <div key={cat.categoria} className="grid gap-x-10 gap-y-4 md:grid-cols-12 pt-12 md:pt-16">
            <div className="md:col-span-4">
              <div className="md:sticky md:top-40 flex items-baseline gap-3 md:block">
                <h2 className="font-titular text-4xl md:text-6xl leading-none text-corozo">{cat.categoria}</h2>
                <p className="font-texto font-medium tracking-[0.22em] text-xs uppercase md:mt-4">
                  {cat.items.length} productos
                </p>
              </div>
            </div>

            <ul className="md:col-span-8 border-b-2 border-tinta">
              {cat.items.map(item => (
                <ProductCard key={item.id} item={item} onOpen={setModal} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal item={modal} onClose={() => setModal(null)} />
    </section>
  );
}
