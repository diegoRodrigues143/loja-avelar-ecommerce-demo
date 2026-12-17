export function Logo({ className = "text-[1.7rem]" }: { className?: string }) {
  return <span className={`font-titulo leading-none tracking-[0.15em] ${className}`}>AVELAR</span>;
}
/** A avelã com o A: etiqueta, ícone do site e detalhes. */
export function Simbolo({ className = "w-14" }: { className?: string }) {
  return (
    <svg viewBox="14 8 92 104" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
      <path d="M60 108C28 96 18 68 26 44C40 34 80 34 94 44C102 68 92 96 60 108Z" />
      <path d="M26 44C36 22 84 22 94 44M60 26V12M42 84L60 46L78 84M49 70H71" />
    </svg>
  );
}
