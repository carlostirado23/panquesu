import { WA_NUMBER } from '../config';

export default function Modal({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-tinta/70 backdrop-blur-sm" />

      {/* Card */}
      <div
        className="relative z-10 bg-mantequilla text-tinta rounded-2xl shadow-2xl max-w-md w-full overflow-hidden modal-overlay"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h2 className="font-titular text-4xl md:text-5xl leading-[0.95] text-corozo">{item.nombre}</h2>
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="shrink-0 w-11 h-11 -mt-2 -mr-2 rounded-full border-2 border-tinta flex items-center justify-center text-sm transition-colors hover:bg-tinta hover:text-mantequilla"
            >
              ✕
            </button>
          </div>

          <p className="font-texto text-lg leading-relaxed mb-8">{item.descripcion}</p>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-tinta pt-5">
            <div>
              <p className="font-texto font-medium text-xs uppercase tracking-[0.22em] mb-1">Precio</p>
              <p className="font-titular text-4xl leading-none">
                ${item.precio.toLocaleString()}
                <span className="font-texto font-medium text-xs tracking-[0.18em] ml-2">COP</span>
              </p>
            </div>

            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hola! Quiero pedir un(a) ${item.nombre} 🥐`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 min-h-[48px] px-6 rounded-full bg-green-700 hover:bg-green-800 text-white font-texto font-semibold text-sm transition-colors"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-300" />
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
