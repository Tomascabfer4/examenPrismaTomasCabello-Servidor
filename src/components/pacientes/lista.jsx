"use client";
import Link from "next/link";
import { use } from "react";
import Modal from "@/components/modal";
import Form from "@/components/pacientes/form";
import {
  eliminarPaciente,
  insertarPaciente,
  modificarPaciente,
} from "@/lib/actions";
import { FilePenLineIcon, PlusIcon, TrashIcon } from "lucide-react";

export default function Lista({
  promesaPacientes,
  promesaPlantasIdNombre,
  promesaMedicinasIdNombre,
}) {
  const pacientes = use(promesaPacientes);
  const plantasIdNombre = use(promesaPlantasIdNombre);
  const medicinasIdNombre = use(promesaMedicinasIdNombre);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end items-center gap-4 pb-4">
        <Modal
          openElement={
            <PlusIcon
              size={32}
              className="text-green-500 border border-green-500 rounded-full bg-green-200 p-2 cursor-pointer hover:text-green-500 hover:bg-green-300 dark:text-green-400 dark:bg-green-900 dark:hover:bg-green-800"
            />
          }
        >
          <h2 className="text-2xl font-bold">INSERTAR PACIENTE</h2>
          <Form
            action={insertarPaciente}
            plantasIdNombre={plantasIdNombre}
            medicinasIdNombre={medicinasIdNombre}
            textSubmit="Insertar"
          />
        </Modal>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-10">
        {pacientes.map((paciente) => (
          <Item
            paciente={paciente}
            plantasIdNombre={plantasIdNombre}
            medicinasIdNombre={medicinasIdNombre}
            key={paciente.id}
          />
        ))}
      </div>
    </div>
  );
}

function Item({ paciente, plantasIdNombre, medicinasIdNombre }) {
  return (
    <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900 shadow-md">
      <Link href={`/pacientes/${paciente.id}`}>
        <p>Nombre: {paciente.nombre} </p>
        <p>
          Fecha de nacimiento: {paciente.fecha_nacimiento.toLocaleDateString()}
        </p>
        <p>Grupo: {paciente.planta ? paciente.planta.nombre : "Sin planta"}</p>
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
          <h2 className="text-2xl font-bold">ACTUALIZAR PLANTA</h2>
          <Form
            action={modificarPaciente}
            paciente={paciente}
            plantasIdNombre={plantasIdNombre}
            medicinasIdNombre={medicinasIdNombre}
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
          <h2 className="text-2xl font-bold">ELIMINAR PLANTA</h2>
          <Form
            action={eliminarPaciente}
            paciente={paciente}
            plantasIdNombre={plantasIdNombre}
            medicinasIdNombre={medicinasIdNombre}
            disabled={true}
            textSubmit="Eliminar"
          />
        </Modal>
      </div>
    </div>
  );
}
