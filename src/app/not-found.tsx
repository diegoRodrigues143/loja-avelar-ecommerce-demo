import Link from "next/link";
import { Logo, Simbolo } from "@/components/logo";
export default function NaoEncontrada() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 bg-copa px-6 text-center text-osso">
      <Simbolo className="w-16" />
      <h1 className="text-[clamp(2.2rem,5vw,4rem)]">Esta página não existe</h1>
      <p>O endereço pode ter mudado ou a peça saiu de linha.</p>
      <div className="flex flex-wrap items-center justify-center gap-6"><Link href="/colecao/todos" className="botao bg-osso! text-casca!">Ver as peças</Link><Link href="/" className="sublinhado">Ir para o início</Link></div>
      <Logo className="mt-10 text-xl" />
    </main>
  );
}
