import { WA_NUMBER } from '../config';

export default function WAButton() {
  return (
    <a
      href={`https://wa.me/${WA_NUMBER}`}
      target="_blank"
      rel="noreferrer"
      title="Escríbenos por WhatsApp"
      className="wa-btn fixed z-40 bottom-6 right-6 inline-flex items-center gap-2.5 min-h-[48px] px-5 rounded-full bg-tinta text-mantequilla font-texto font-semibold text-sm shadow-xl shadow-tinta/30 transition-colors hover:bg-green-700"
    >
      <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
      WhatsApp
    </a>
  );
}
