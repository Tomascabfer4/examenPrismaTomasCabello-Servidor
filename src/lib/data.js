"use server";

import prisma from "@/lib/prisma";

// ------------------------- CONDUCTORES -------------------------

export async function obtenerConductores() {
  try {
    // await new Promise((resolve) => setTimeout(resolve, 1000))
    const conductores = await prisma.conductor.findMany({
      include: {
        viajes: {
          select: {
            id: true,
            origen: true,
            destino: true,
            fecha_y_hora: true
          },
        },
        //TAMBIÉN PODEMOS HACER ESTO PARA TRAERNOS TODA LA INFORMACIÓN DE PACIENTES
        //pacientes: true
      },
    });
    return conductores;
  } catch (error) {
    console.log(error);
  }
}

export async function obtenerConductor(id) {
  try {
    // await new Promise((resolve) => setTimeout(resolve, 1000))
    const conductor = await prisma.conductor.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        viajes: true,
      },
    });
    return conductor;
  } catch (error) {
    console.log(error);
  }
}

export async function obtenerConductoresIdNombre() {
  try {
    const conductores = await prisma.conductor.findMany({
      select: {
        id: true,
        nombre: true,
      },
    });
    return conductores;
  } catch (error) {
    console.log(error);
  }
}

// ------------------------- VIAJES -------------------------

export async function obtenerViajes() {
  try {
    const viajes = await prisma.viaje.findMany({
      select: {
        id: true,
        origen: true,
        destino: true,
        fecha_y_hora: true,
        precio_billete: true,
        conductor: {
          select: {
            id: true,
            nombre: true,
          },
        },
        pasajeros: {
          select: {
            id: true,
            nombre: true,
          },
        },
      },
    });
    console.log(viajes);
    return viajes;
  } catch (error) {
    console.log(error);
  }
}

export async function obtenerViaje(id) {
  try {
    const viaje = await prisma.viaje.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        conductor: true,
        pasajeros: true,
      },
    });
    return viaje;
  } catch (error) {
    console.log(error);
  }
}

export async function obtenerViajesIdNombre() {
  try {
    const viajes = await prisma.viaje.findMany({
      select: {
        id: true,
        nombre: true,
      },
    });
    return viajes;
  } catch (error) {
    console.log(error);
  }
}

// ------------------------- PASAJEROS -------------------------

export async function obtenerPasajeros() {
  try {
    const pasajeros = await prisma.pasajero.findMany({
      include: {
        viajes: {
          select: {
            id: true,
            origen: true,
            destino: true,
            fecha_y_hora: true
          },
        },
      },
    });
    return pasajeros;
  } catch (error) {
    console.log(error);
  }
}

export async function obtenerPasajero(id) {
  try {
    const pasajeros = await prisma.pasajero.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        viajes: true,
      },
    });
    return pasajeros;
  } catch (error) {
    console.log(error);
  }
}

export async function obtenerPasajerosIdNombre() {
  try {
    const pasajeros = await prisma.pasajero.findMany({
      select: {
        id: true,
        nombre: true,
      },
    });
    return pasajeros;
  } catch (error) {
    console.log(error);
  }
}