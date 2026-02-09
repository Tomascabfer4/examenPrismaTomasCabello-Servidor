import conductores from "./data/conductores.json" with { type: "json" };
import viajes from "./data/viajes.json" with { type: "json" };
import pasajeros from "./data/pasajeros.json" with { type: "json" };

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  try {
    console.log("🚌 Iniciando Seed para Sistema de Transportes...");

    // 1. LIMPIEZA DE BASE DE DATOS
    console.log("🧹 Limpiando tablas...");
    await prisma.$transaction([
      prisma.$executeRawUnsafe("SET FOREIGN_KEY_CHECKS = 0;"),
      prisma.$executeRawUnsafe("TRUNCATE TABLE Conductor;"),
      prisma.$executeRawUnsafe("TRUNCATE TABLE Viaje;"),
      prisma.$executeRawUnsafe("TRUNCATE TABLE Pasajero;"),
      prisma.$executeRawUnsafe("TRUNCATE TABLE _PasajeroToViaje;"), // Tabla N:M automática
      prisma.$executeRawUnsafe("SET FOREIGN_KEY_CHECKS = 1;"),
    ]);

    // 2. CREAR CONDUCTORES
    console.log("👨‍✈️ Añadiendo conductores...");
    await prisma.conductor.createMany({
      data: conductores,
      skipDuplicates: true,
    });

    // 3. CREAR PASAJEROS
    console.log("👥 Añadiendo pasajeros...");
    await prisma.pasajero.createMany({
      data: pasajeros,
      skipDuplicates: true,
    });

    // 4. CREAR VIAJES (Transformando fechas)
    console.log("🛣️ Añadiendo viajes...");
    const viajesData = viajes.map((v) => ({
      ...v,
      fecha_y_hora: new Date(v.fecha_y_hora),
    }));

    await prisma.viaje.createMany({
      data: viajesData,
      skipDuplicates: true,
    });

    // 5. VINCULAR PASAJEROS A VIAJES (Relación Muchos a Muchos)
    console.log("🔗 Vinculando pasajeros a viajes de prueba...");

    // Ejemplo: Tomamos el primer viaje y le asignamos un par de pasajeros
    const primerViaje = await prisma.viaje.findFirst();
    const algunosPasajeros = await prisma.pasajero.findMany({ take: 2 });

    if (primerViaje && algunosPasajeros.length > 0) {
      await prisma.viaje.update({
        where: { id: primerViaje.id },
        data: {
          pasajeros: {
            connect: algunosPasajeros.map(p => ({ id: p.id })),
          },
        },
      });
    }

    console.log("✅ Seed de transportes completado con éxito!");
  } catch (error) {
    console.error("❌ Error durante el seed:", error);
    process.exit(1);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());