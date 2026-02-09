import ListaMedicinas from "@/components/medicinas/lista";
import { obtenerMedicinas } from "@/lib/data";
import { Suspense } from "react";
import Link from "next/link";

export default function PaginaMedicinas() {
  const promesaMedicinas = obtenerMedicinas(); // Promesa, no usamos AWAIT

  return (
    <div className="p-4">
      <div className="flex justify-center items-center gap-4 pb-4">
        <Link
          href="/"
          className="text-4xl font-bold text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Medicinas
        </Link>
      </div>

      <Suspense
        fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
      >
        <ListaMedicinas promesaMedicinas={promesaMedicinas} />
      </Suspense>
    </div>
  );
}
