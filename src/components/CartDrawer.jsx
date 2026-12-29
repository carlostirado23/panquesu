import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onPedir }) {
  const { items, count, total, update } = useCart();
  const [open, setOpen] = useState(false);

  if (count === 0) return null;

  return (
    <>
      {/* Floating pill */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 min-h-[52px] bg-corozo text-mantequilla pl-3 pr-6 rounded-full shadow-2xl shadow-tinta/30 flex items-center gap-3 font-texto font-semibold whitespace-nowrap transition-colors hover:bg-tinta"
      >
        <span className="bg-queso text-tinta text-sm w-8 h-8 rounded-full flex items-center justify-center font-bold">
          {count}
        </span>
        <span>Ver pedido</span>
        <span className="font-titular text-lg">${total.toLocaleString()}</span>
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-tinta/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-2xl bg-crema text-tinta rounded-t-2xl p-6 md:p-8 max-h-[80vh] overflow-y-auto shadow-2xl modal-overlay">

            <div className="flex items-center justify-between mb-5">
              <h2 className="font-titular text-4xl leading-none">Tu pedido</h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar"
                className="w-11 h-11 rounded-full border-2 border-tinta flex items-center justify-center text-sm transition-colors hover:bg-tinta hover:text-mantequilla"
              >✕</button>
            </div>

            <ul>
              {items.map(item => (
                <li key={item.id} className="flex items-center gap-3 border-t-2 border-tinta py-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-titular text-xl leading-tight truncate">{item.nombre}</p>
                    <p className="font-texto text-sm font-medium mt-0.5">
                      ${(item.precio * item.cantidad).toLocaleString()} COP
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => update(item.id, item.cantidad - 1)}
                      aria-label={`Quitar un ${item.nombre}`}
                      className="w-11 h-11 rounded-full border-2 border-tinta font-texto font-bold text-lg flex items-center justify-center transition-colors hover:bg-tinta hover:text-mantequilla"
                    >−</button>
                    <span className="font-titular text-xl w-7 text-center">{item.cantidad}</span>
                    <button
                      onClick={() => update(item.id, item.cantidad + 1)}
                      aria-label={`Agregar otro ${item.nombre}`}
                      className="w-11 h-11 rounded-full bg-corozo text-mantequilla font-texto font-bold text-lg flex items-center justify-center transition-colors hover:bg-tinta"
                    >+</button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-baseline justify-between border-t-2 border-tinta pt-4 mb-6">
              <span className="font-texto font-medium tracking-[0.22em] text-xs uppercase">Total</span>
              <span className="font-titular text-3xl text-corozo">${total.toLocaleString()} COP</span>
            </div>

            <button
              onClick={() => { setOpen(false); onPedir(); }}
              className="w-full min-h-[56px] bg-green-700 hover:bg-green-800 text-white font-texto font-semibold rounded-full transition-colors text-base flex items-center justify-center gap-2.5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-300" />
              Pedir por WhatsApp
            </button>
          </div>
        </div>
      )}
    </>
  );
}
