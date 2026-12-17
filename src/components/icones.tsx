const base = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const Lupa = () => <svg {...base}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>;
export const Pessoa = () => <svg {...base}><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-5.5 7.500-5.500s6.500 1.500 7.500 5.500" /></svg>;
export const Sacola = () => <svg {...base}><path d="M5 8h14l1 12.500H4L5 8Z" /><path d="M8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500" /></svg>;
export const Coracao = ({ cheio = false }: { cheio?: boolean }) => <svg {...base} fill={cheio ? "currentColor" : "none"}><path d="M12 20S3.500 15 3.500 9.200A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2.200C20.500 15 12 20 12 20Z" /></svg>;
export const Fechar = () => <svg {...base}><path d="m5.500 5.500 13 13m0-13-13 13" /></svg>;
export const Seta = ({ className }: { className?: string }) => <svg {...base} className={className}><path d="M4 12h16m-6-6 6 6-6 6" /></svg>;
export const Ajustes = () => <svg {...base}><path d="M4 8h9m4 0h3M4 16h3m4 0h9" /><circle cx="15" cy="8" r="2" /><circle cx="9" cy="16" r="2" /></svg>;
export const Certo = () => <svg {...base}><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>;
export const Cadeado = () => <svg {...base} width={18} height={18}><rect x="5" y="10.500" width="14" height="9.500" /><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" /></svg>;
export const Regua = () => <svg {...base}><rect x="2.500" y="8" width="19" height="8" /><path d="M6.500 8v3m3.700-3v4m3.600-4v3m3.700-3v4" /></svg>;
