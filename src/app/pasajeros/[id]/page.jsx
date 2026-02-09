import BackButton from "@/components/back-button";
import { obtenerPasajero } from "@/lib/data";
import { Suspense, use } from "react";

async function PaginaPasajero({ params }) {
  const { id } = await params;

  const promesaPasajero = obtenerPasajero(id); // Promesa, no usamos AWAIT

  return (
    <div>
      <BackButton className="cursor-pointer hover:text-blue-600">
        <h1 className="text-4xl font-bold my-8 text-blue-500 dark:text-blue-400">
          Pasajero
        </h1>
      </BackButton>

      <Suspense
        fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
      >
        <Pasajero promesaPasajero={promesaPasajero} />
      </Suspense>
    </div>
  );
}

export default PaginaPasajero;

function Pasajero({ promesaPasajero }) {
  const pasajero = use(promesaPasajero);

  return (
    <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900 shadow-md max-w-md">
      <p className="text-lg">
        <span className="font-bold">Nombre:</span> {pasajero.nombre}
      </p>
      <p className="text-lg">
        <span className="font-bold">Bonobus:</span> {pasajero.bonobus ? "✅ Sí" : "❌ No"}
      </p>
    </div>
  );
}
