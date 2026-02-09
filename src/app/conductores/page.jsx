import ListaConductores from "@/components/conductores/lista";
import { obtenerConductores } from "@/lib/data";
import Link from "next/link";
import { Suspense } from "react";

export default function PaginaConductores() {
  const promesaConductores = obtenerConductores(); // Promesa, no usamos AWAIT

  return (
    <div className="p-4">
      <div className="flex justify-center items-center gap-4 pb-4">
        <Link
          href="/"
          className="text-4xl font-bold text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Conductores
        </Link>
      </div>

      <Suspense
        fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
      >
        <ListaConductores promesaConductores={promesaConductores} />
      </Suspense>
    </div>
  );
}
