"use client";
import Link from "next/link";
import { use } from "react";
// import Modal from "@/components/modal";
// import Form from "@/components/pasajeros/form";
// import {
//   eliminarMedicina,
//   insertarMedicina,
//   modificarMedicina,
// } from "@/lib/actions";
import { FilePenLineIcon, PlusIcon, TrashIcon } from "lucide-react";

export default function Lista({ promesaPasajeros }) {
  const pasajeros = use(promesaPasajeros);

  return (
    <div className="flex flex-col gap-4">
      {/* <div className="flex justify-end items-center gap-4 pb-4">
        <Modal
          openElement={
            <PlusIcon
              size={32}
              className="text-green-500 border border-green-500 rounded-full bg-green-200 p-2 cursor-pointer hover:text-green-500 hover:bg-green-300 dark:text-green-400 dark:bg-green-900 dark:hover:bg-green-800"
            />
          }
        >
          <h2 className="text-2xl font-bold">INSERTAR MEDICINA</h2>
          <Form action={insertarMedicina} textSubmit="Insertar" />
        </Modal>
      </div> */}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-10">
        {pasajeros.map((pasajero) => (
          <Item pasajero={pasajero} key={pasajero.id} />
        ))}
      </div>
    </div>
  );
}

function Item({ pasajero }) {
  return (
    <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900 shadow-md">
      {/* <Link href={`/pasajeros/${pasajero.id}`}> */}
        <p>Nombre: {pasajero.nombre} </p>
        <p>Bonobus: {pasajero.bonobus ? "✅ Sí" : "❌ No"}</p>
      {/* </Link> */}
      {/* <div className="flex gap-2 justify-end">
        <Modal
          openElement={
            <FilePenLineIcon
              size={32}
              className="text-orange-500 border border-orange-500 rounded-full bg-orange-200 p-2 cursor-pointer hover:text-orange-500 hover:bg-orange-300 dark:text-orange-400 dark:bg-orange-900 dark:hover:bg-orange-800"
            />
          }
        >
          {" "}
          <h2 className="text-2xl font-bold">ACTUALIZAR MEDICINA</h2>
          <Form
            action={modificarMedicina}
            medicina={medicina}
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
          <h2 className="text-2xl font-bold">ELIMINAR MEDICINA</h2>
          <Form
            action={eliminarMedicina}
            medicina={medicina}
            disabled={true}
            textSubmit="Eliminar"
          />
        </Modal>
      </div> */}
    </div>
  );
}
