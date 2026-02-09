import BackButton from "@/components/back-button";
import { obtenerConductor } from "@/lib/data";
import { Suspense, use } from "react";

async function PaginaConductor({ params }) {
  const { id } = await params;

  const promesaConductor = obtenerConductor(id); // Promesa, no usamos AWAIT

  return (
    <div>
      <BackButton className="cursor-pointer hover:text-blue-600">
        <h1 className="text-4xl font-bold my-8 text-blue-500 dark:text-blue-400">
          Conductor
        </h1>
      </BackButton>

      <Suspense
        fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
      >
        <Conductor promesaConductor={promesaConductor} />
      </Suspense>
    </div>
  );
}

export default PaginaConductor;

function Conductor({ promesaConductor }) {
  const conductor = use(promesaConductor);

  return (
    <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900 shadow-md max-w-md">
      <p className="text-lg">
        <span className="font-bold">Nombre:</span> {conductor.nombre}
      </p>
      <p className="text-lg">
        <span className="font-bold">Telefono:</span> {conductor.telefono}
      </p>
    </div>
  );
}
