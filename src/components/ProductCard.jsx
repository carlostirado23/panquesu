import { useCart } from '../context/CartContext';

export default function ProductCard({ item, onOpen }) {
  const { add, update, items } = useCart();
  const inCart = items.find(i => i.id === item.id);

  return (
    <li
      onClick={() => onOpen(item)}
      className="group cursor-pointer grid grid-cols-[1fr_auto] gap-x-4 items-center border-t-2 border-tinta py-5 md:py-6 px-1 md:px-4 transition-colors duration-200 hover:bg-mantequilla"
    >
      {/* Info */}
      <div className="min-w-0">
        <h3 className="font-titular text-2xl md:text-3xl leading-tight transition-colors duration-200 group-hover:text-corozo">
          <button type="button" className="text-left">{item.nombre}</button>
        </h3>
        <p className="font-texto text-sm md:text-base text-tinta/80 mt-1 leading-relaxed">
          {item.descripcion}
        </p>
      </div>

      {/* Precio + acción */}
      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:gap-6">
        <span className="font-titular text-2xl md:text-3xl leading-none whitespace-nowrap">
          ${item.precio.toLocaleString()}
        </span>

        {inCart ? (
          <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => update(item.id, inCart.cantidad - 1)}
              aria-label={`Quitar un ${item.nombre}`}
              className="w-11 h-11 rounded-full border-2 border-tinta font-texto font-bold text-lg flex items-center justify-center transition-colors hover:bg-tinta hover:text-mantequilla"
            >−</button>
            <span className="font-titular text-xl w-7 text-center">{inCart.cantidad}</span>
            <button
              onClick={() => update(item.id, inCart.cantidad + 1)}
              aria-label={`Agregar otro ${item.nombre}`}
              className="w-11 h-11 rounded-full bg-corozo text-mantequilla font-texto font-bold text-lg flex items-center justify-center transition-colors hover:bg-tinta"
            >+</button>
          </div>
        ) : (
          <button
            onClick={e => { e.stopPropagation(); add(item); }}
            className="min-h-[44px] px-5 rounded-full bg-tinta text-mantequilla font-texto font-semibold text-xs tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-200 hover:bg-corozo"
          >
            + Agregar
          </button>
        )}
      </div>
    </li>
  );
}
