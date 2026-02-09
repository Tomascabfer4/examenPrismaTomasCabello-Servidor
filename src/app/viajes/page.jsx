import ListaViajes from "@/components/viajes/lista";
import {
  obtenerPasajerosIdNombre,
  obtenerViajes,
  obtenerConductoresIdNombre,
} from "@/lib/data";
import { Suspense } from "react";
import Link from "next/link";

export default function PaginaViajes() {
  const promesaViajes = obtenerViajes(); // Promesa, no usamos AWAIT
  const promesaConductoresIdNombre = obtenerConductoresIdNombre();
  const promesaPasajerosIdNombre = obtenerPasajerosIdNombre();

  return (
    <div className="p-4">
      <div className="flex justify-center items-center gap-4 pb-4">
        <Link
          href="/"
          className="text-4xl font-bold text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Viajes
        </Link>
      </div>

      <Suspense
        fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
      >
        <ListaViajes
          promesaViajes={promesaViajes}
          promesaConductoresIdNombre={promesaConductoresIdNombre}
          promesaPasajerosIdNombre={promesaPasajerosIdNombre}
        />
      </Suspense>
    </div>
  );
}
