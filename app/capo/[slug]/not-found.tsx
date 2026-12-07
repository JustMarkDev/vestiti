import Link from "next/link";

export default function NotFound() {
  return (
    <div className="sunk mx-auto max-w-lg p-10 text-center">
      <h1 className="font-display text-3xl font-bold">Capo non trovato</h1>
      <p className="mt-2 text-body">Questo indirizzo non corrisponde a nessun capo del catalogo.</p>
      <Link href="/catalogo" className="btn btn-primary mt-6">
        Torna al catalogo
      </Link>
    </div>
  );
}
