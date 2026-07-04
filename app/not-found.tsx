import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pagină negăsită",
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-ink px-6 text-center text-paper">
      <p
        className="select-none font-display text-[7rem] font-semibold leading-none tracking-tight text-transparent md:text-[10rem]"
        style={{ WebkitTextStroke: "2px rgba(250,250,248,0.22)" }}
        aria-hidden="true"
      >
        404
      </p>
      <h1 className="mt-6 font-display text-2xl font-medium tracking-tight md:text-3xl">
        Pagina asta are displayul spart.
      </h1>
      <p className="mt-3 max-w-md text-white/60">
        Noi reparăm telefoane, nu linkuri — dar pagina principală funcționează impecabil.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-volt px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_28px_rgba(204,255,0,0.3)]"
      >
        Înapoi acasă
      </Link>
    </main>
  );
}
