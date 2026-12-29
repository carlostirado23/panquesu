import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { WA_NUMBER } from '../config';

export default function OrderModal({ onClose }) {
  const { items, total, clear } = useCart();
  const [mesa, setMesa] = useState('');
  const [enviado, setEnviado] = useState(false);

  function buildMessage() {
    const lineas = items
      .map(i => `• ${i.cantidad}x ${i.nombre} — $${(i.precio * i.cantidad).toLocaleString()} COP`)
      .join('\n');
    return `🥐 *Pedido — Mesa ${mesa}*\n\n${lineas}\n\n*Total: $${total.toLocaleString()} COP*`;
  }

  function handleEnviar() {
    if (!mesa.trim()) return;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, '_blank');
    setEnviado(true);
    clear();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-tinta/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 bg-crema text-tinta rounded-2xl shadow-2xl max-w-sm w-full p-6 md:p-8 modal-overlay">

        {enviado ? (
          <div className="py-2">
            <h2 className="font-titular text-4xl leading-[0.95] text-corozo mb-4">¡Pedido enviado!</h2>
            <p className="font-texto text-base mb-8 leading-relaxed">
              WhatsApp se abrió con tu pedido listo.<br />Solo toca <strong>Enviar</strong> en WhatsApp.
            </p>
            <button
              onClick={onClose}
              className="w-full min-h-[52px] bg-tinta text-mantequilla font-texto font-semibold rounded-full transition-colors hover:bg-corozo"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-titular text-4xl leading-[0.95] mb-3">¿Cuál es tu mesa?</h2>
            <p className="font-texto text-sm text-tinta/80 mb-5">
              Ingresa el número para que sepamos dónde llevar tu pedido.
            </p>

            <input
              type="number"
              min="1"
              placeholder="Número de mesa"
              aria-label="Número de mesa"
              value={mesa}
              onChange={e => setMesa(e.target.value)}
              autoFocus
              className="w-full border-2 border-tinta focus:border-corozo rounded-xl px-4 py-3 font-titular text-2xl text-center mb-5 outline-none transition-colors bg-white placeholder:font-texto placeholder:text-base placeholder:text-tinta/60"
            />

            {/* Resumen */}
            <div className="mb-5 max-h-44 overflow-y-auto border-t-2 border-tinta pt-3 space-y-1.5">
              {items.map(i => (
                <div key={i.id} className="flex justify-between gap-3 font-texto text-sm">
                  <span>{i.cantidad}x {i.nombre}</span>
                  <span className="font-semibold">${(i.precio * i.cantidad).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t-2 border-tinta pt-3 mt-3 flex items-baseline justify-between">
                <span className="font-texto font-medium tracking-[0.22em] text-xs uppercase">Total</span>
                <span className="font-titular text-2xl text-corozo">${total.toLocaleString()} COP</span>
              </div>
            </div>

            <button
              onClick={handleEnviar}
              disabled={!mesa.trim()}
              className="w-full min-h-[56px] bg-green-700 hover:bg-green-800 disabled:bg-tinta/20 disabled:text-tinta/60 disabled:cursor-not-allowed text-white font-texto font-semibold rounded-full transition-colors flex items-center justify-center gap-2.5"
            >
              Enviar pedido por WhatsApp
            </button>
            <button
              onClick={onClose}
              className="w-full mt-2 min-h-[44px] font-texto text-sm underline underline-offset-4 transition-colors hover:text-corozo"
            >
              Cancelar
            </button>
          </>
        )}
      </div>
    </div>
  );
}
