// import BackButton from "@/components/back-button";
// import { obtenerMedicina } from "@/lib/data";
// import { Suspense, use } from "react";

// async function PaginaMedicina({ params }) {
//   const { id } = await params;

//   const promesaMedicina = obtenerMedicina(id); // Promesa, no usamos AWAIT

//   return (
//     <div>
//       <BackButton className="cursor-pointer hover:text-blue-600">
//         <h1 className="text-4xl font-bold my-8 text-blue-500 dark:text-blue-400">
//           Medicina
//         </h1>
//       </BackButton>

//       <Suspense
//         fallback={<p className="text-2xl text-blue-400">Cargando...</p>}
//       >
//         <Medicina promesaMedicina={promesaMedicina} />
//       </Suspense>
//     </div>
//   );
// }

// export default PaginaMedicina;

// function Medicina({ promesaMedicina }) {
//   const medicina = use(promesaMedicina);

//   return (
//     <div className="p-4 rounded-lg bg-blue-200 dark:bg-blue-950 dark:text-white border border-transparent dark:border-blue-900 shadow-md max-w-md">
//       <p className="text-lg">
//         <span className="font-bold">Nombre:</span> {medicina.nombre}
//       </p>
//       <p className="text-lg">
//         <span className="font-bold">Vía:</span> {medicina.via}
//       </p>
//     </div>
//   );
// }
