// import BackButton from "@/components/back-button";
// import { obtenerPaciente } from "@/lib/data";
// import { Suspense, use } from "react";

// async function PaginaPaciente({ params }) {
//   const { id } = await params;

//   const promesaPaciente = obtenerPaciente(id); // Promesa, no usamos AWAIT

//   return (
//     <div>
//       <BackButton className="cursor-pointer hover:text-blue-600">
//         <h1 className="text-4xl font-bold my-8 text-blue-500 dark:text-blue-400">
//           Paciente
//         </h1>
//       </BackButton>

//       <Suspense
//         fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
//       >
//         <Paciente promesaPaciente={promesaPaciente} />
//       </Suspense>
//     </div>
//   );
// }

// export default PaginaPaciente;

// function Paciente({ promesaPaciente }) {
//   const paciente = use(promesaPaciente);

//   return (
//     <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900 shadow-md max-w-md">
//       <p className="text-lg">
//         <span className="font-bold">Nombre:</span> {paciente.nombre}
//       </p>
//       <p className="text-lg">
//         <span className="font-bold">Fecha Nacimiento:</span>{" "}
//         {paciente.fecha_nacimiento.toLocaleDateString()}
//       </p>
//       <p className="text-lg">
//         <span className="font-bold">Planta:</span> {paciente?.planta?.nombre}
//       </p>
//       <p className="text-lg">
//         <span className="font-bold">Medicinas:</span>{" "}
//         {paciente?.medicinas?.map((a) => a.nombre).join(", ")}
//       </p>
//     </div>
//   );
// }
