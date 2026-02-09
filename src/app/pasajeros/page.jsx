import ListaPasajeros from "@/components/pasajeros/lista";
import { obtenerPasajeros } from "@/lib/data";
import { Suspense } from "react";
import Link from "next/link";

export default function PaginaPasajeros() {
  const promesaPasajeros = obtenerPasajeros(); // Promesa, no usamos AWAIT

  return (
    <div className="p-4">
      <div className="flex justify-center items-center gap-4 pb-4">
        <Link
          href="/"
          className="text-4xl font-bold text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Pasajeros
        </Link>
      </div>

      <Suspense
        fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
      >
        <ListaPasajeros promesaPasajeros={promesaPasajeros} />
      </Suspense>
    </div>
  );
}
