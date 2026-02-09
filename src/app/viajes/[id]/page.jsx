import BackButton from "@/components/back-button";
import { obtenerViaje } from "@/lib/data";
import { Suspense, use } from "react";

async function PaginaViaje({ params }) {
  const { id } = await params;

  const promesaViaje = obtenerViaje(id); // Promesa, no usamos AWAIT

  return (
    <div>
      <BackButton className="cursor-pointer hover:text-blue-600">
        <h1 className="text-4xl font-bold my-8 text-blue-500 dark:text-blue-400">
          Viaje
        </h1>
      </BackButton>

      <Suspense
        fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
      >
        <Viaje promesaViaje={promesaViaje} />
      </Suspense>
    </div>
  );
}

export default PaginaViaje;

function Viaje({ promesaViaje }) {
  const viaje = use(promesaViaje);

  return (
    <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900 shadow-md max-w-md">
      <p className="text-lg">
        <span className="font-bold">Fecha Y Hora:</span> {viaje.fecha_y_hora.toLocaleDateString()}
      </p>
      <p className="text-lg">
        <span className="font-bold">Origen:</span>
        {viaje.origen}
      </p>
      <p className="text-lg">
        <span className="font-bold">Destino:</span>
        {viaje.destino}
      </p>
      <p className="text-lg">
        <span className="font-bold">Origen:</span>
        {Number(viaje.precio_billete || 0).toFixed(2)} €
      </p>
      <p className="text-lg">
        <span className="font-bold">Conductor:</span> {viaje?.conductor?.nombre}
      </p>
      <p className="text-lg">
        <span className="font-bold">Pasajeros:</span>{" "}
        {viaje?.pasajeros?.map((a) => a.nombre).join(", ")}
      </p>
    </div>
  );
}
