import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen min-w-screen grid place-items-center">
      <h1 className="text-4xl font-extrabold text-blue-800">Transporte</h1>

      <div className="flex flex-col gap-4 font-bold text-white">
        <Link
          href="/conductores"
          className="rounded-lg text-center text-2xl py-10 px-20 bg-radial-[at_20%_20%] from-white to-indigo-900 to-75% shadow-neutral-700 shadow-lg"
        >
          CONDUCTORES
        </Link>

        <Link
          href="/viajes"
          className="rounded-lg text-center text-2xl py-10 px-20 bg-radial-[at_20%_20%] from-white to-amber-900 to-75% shadow-neutral-700 shadow-lg"
        >
          VIAJES
        </Link>
        <Link
          href="/pasajeros"
          className="rounded-lg text-center text-2xl py-10 px-20 bg-radial-[at_20%_20%] from-white to-emerald-900 to-75% shadow-neutral-700 shadow-lg"
        >
          PASAJEROS
        </Link>
      </div>
    </div>
  );
}
