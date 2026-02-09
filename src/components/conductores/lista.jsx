"use client";
import { FilePenLineIcon, PlusIcon, TrashIcon } from "lucide-react";
import Link from "next/link";
import { use, useState } from "react";
import Modal from "@/components/modal";
import Form from "@/components/conductores/form";
import { eliminarConductor, insertarConductor, modificarConductor } from "@/lib/actions";

export default function Lista({ promesaConductores }) {
  const dataConductores = use(promesaConductores);
  const [propiedad, setPropiedad] = useState("nombre");
  const [orden, setOrden] = useState("");
  const [buscar, setBuscar] = useState("");

  let conductores = dataConductores;
  if (orden === "asc")
    conductores = dataConductores.toSorted((a, b) =>
      a[propiedad].localeCompare(b[propiedad]),
    );
  if (orden === "desc")
    conductores = dataConductores.toSorted((a, b) =>
      b[propiedad].localeCompare(a[propiedad]),
    );

  if (buscar)
    conductores = conductores.filter(
      (conductor) =>
        conductor.nombre.toLowerCase().includes(buscar.toLowerCase()) ||
        conductor.telefono.toLowerCase().includes(buscar.toLowerCase()),
    );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2 mb-2">
        <fieldset className="flex flex-wrap gap-2 mb-2">
          <legend className="font-bold px-2 rounded-md bg-white/50 dark:bg-slate-900/80 dark:text-white">
            Filtrar
          </legend>
          <input
            type="search"
            placeholder="Buscar"
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
            className="p-2 border border-gray-300 rounded-md w-fit bg-white text-black dark:bg-slate-800 dark:text-gray-100 dark:border-slate-600"
          />
        </fieldset>
        <fieldset className="flex flex-wrap gap-2 mb-2">
          <legend className="font-bold px-2 rounded-md bg-white/50 dark:bg-slate-900/80 dark:text-white">
            Ordenar
          </legend>
          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
className="p-2 border border-gray-300 rounded-md w-fit bg-white text-black dark:bg-slate-800 dark:text-gray-100 dark:border-slate-600"          >
            <option value="">Orden por defecto</option>
            <option value="asc">Ascendente</option>
            <option value="desc">Descendente</option>
          </select>
          <select
            value={propiedad}
            onChange={(e) => setPropiedad(e.target.value)}
className="p-2 border border-gray-300 rounded-md w-fit bg-white text-black dark:bg-slate-800 dark:text-gray-100 dark:border-slate-600"          >
            <option value="nombre">Nombre</option>
            <option value="telefono">Telefono</option>
          </select>
        </fieldset>
      </div>

      <div className="flex justify-end items-center gap-4 pb-4">
        <Modal
          openElement={
            <PlusIcon
              size={32}
              className="text-green-500 border border-green-500 rounded-full bg-green-200 p-2 cursor-pointer hover:text-green-500 hover:bg-green-300 dark:text-green-400 dark:bg-green-900 dark:hover:bg-green-800"
            />
          }
        >
          <h2 className="text-2xl font-bold">INSERTAR CONDUCTOR</h2>
          <Form action={insertarConductor} textSubmit="Insertar" />
        </Modal>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-10">
        {conductores.map((conductor) => (
          <Item conductor={conductor} key={conductor.id} />
        ))}
      </div>
    </div>
  );
}

function Item({ conductor }) {
  return (
    <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900">
      <Link href={`/conductores/${conductor.id}`}>
        <p>Nombre del conductor: {conductor.nombre} </p>
        <p>Telefono del conductor: {conductor.telefono}</p>
      </Link>
      <div className="flex gap-2 justify-end">
        <Modal
          openElement={
            <FilePenLineIcon
              size={32}
              className="text-orange-500 border border-orange-500 rounded-full bg-orange-200 p-2 cursor-pointer hover:text-orange-500 hover:bg-orange-300 dark:text-orange-400 dark:bg-orange-900 dark:hover:bg-orange-800"
            />
          }
        >
          {" "}
          <h2 className="text-2xl font-bold">ACTUALIZAR CONDUCTOR</h2>
          <Form
            action={modificarConductor}
            conductor={conductor}
            textSubmit="Actualizar"
          />
        </Modal>

        <Modal
          openElement={
            <TrashIcon
              size={32}
              className="text-red-500 border border-red-500 rounded-full bg-red-200 p-2 cursor-pointer hover:text-red-500 hover:bg-red-300 dark:text-red-400 dark:bg-red-900 dark:hover:bg-red-800"
            />
          }
        >
          <h2 className="text-2xl font-bold">ELIMINAR CONDUCTOR</h2>
          <Form
            action={eliminarConductor}
            conductor={conductor}
            disabled={true}
            textSubmit="Eliminar"
          />
        </Modal>
      </div>
    </div>
  );
}
