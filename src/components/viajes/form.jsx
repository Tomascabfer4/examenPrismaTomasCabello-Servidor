"use client";
import { RefreshCwIcon } from "lucide-react";
import { useActionState, useId, useEffect } from "react";
import { toast } from "sonner";

export default function Form({
  action,
  viaje,
  conductoresIdNombre,
  pasajerosIdNombre,
  disabled = false,
  textSubmit = "Enviar",
}) {
  const formId = useId();
  const [state, faction, isPending] = useActionState(action, {});

  useEffect(() => {
    if (state.success) {
      toast.success(state.success);
      document.getElementById(formId).closest("dialog").close();
    }
    if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <form
      id={formId}
      action={faction}
      className="flex flex-col gap-2 border p-4 border-blue-400 dark:border-blue-600 rounded-md"
    >
      <input type="hidden" name="id" value={viaje?.id} />

      <input
        type="date"
        name="fecha_y_hora"
        placeholder="Fecha y hora"
        defaultValue={
          viaje?.fecha_y_hora?.toISOString().split("T")[0] ||
          "2000-01-01"
        }
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />

      <input
        type="text"
        name="origen"
        placeholder="Origen"
        defaultValue={viaje?.origen}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      <input
        type="text"
        name="destino"
        placeholder="Destino"
        defaultValue={viaje?.destino}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      <input
        type="number"
        step="0.01"
        name="precio_billete"
        placeholder="Precio del Billete"
        defaultValue={viaje?.precio_billete}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      {/* Select */}
      {disabled ? (
        <p>Conductor: {viaje?.conductor?.nombre}</p>
      ) : (
        <details>
          <summary>Conductor ({viaje?.conductor?.nombre})</summary>
          <select
            className="w-full p-2 border border-blue-400 rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
            name="conductorId"
            key={viaje?.conductorId}
            defaultValue={viaje?.conductorId}
            size={4}
            disabled={disabled}
          >
            <option value="">Seleccionar conductor</option>
            {conductoresIdNombre.map((conductor) => (
              <option value={conductor.id} key={conductor.id}>
                {conductor.nombre}
              </option>
            ))}
          </select>
        </details>
      )}

      {/* Radio */}
      {/* {disabled
                ? <p>Grupo: {estudiante?.grupo?.nombre}</p>
                : <details>
                    <summary>Grupo ({estudiante?.grupo?.nombre})</summary>
                    {gruposIdNombre?.map((grupo) => <div key={grupo.id}>
                        {estudiante?.grupo?.id == grupo.id
                            ? <input key={`radio-${grupo.id}`} type='radio' name='grupoId' value={grupo.id} defaultChecked />
                            : <input type='radio' name='grupoId' value={grupo.id} />
                        }
                        {grupo.nombre}
                    </div>)}
                </details>
            } */}

      {/* Checkbox */}
      {disabled ? (
        <p>Pasajeros: {viaje?.pasajeros?.map((a) => a.nombre).join(", ")}</p>
      ) : (
        <details>
          <summary>
            Pasajeros ({viaje?.pasajeros?.map((a) => a.nombre).join(", ")})
          </summary>

          {pasajerosIdNombre?.map((pasajero) => (
            <label key={pasajero.id} className="block">
              <input
                type="checkbox"
                name={pasajero.id}
                value={pasajero.id}
                defaultChecked={viaje?.pasajeros?.some(
                  (a) => a.id == pasajero.id,
                )}
              />

              {pasajero.nombre}
            </label>
          ))}
        </details>
      )}

      <button
        type="submit"
        className="flex justify-center items-center bg-blue-500 text-white p-2 rounded-md hover:cursor-pointer disabled:bg-blue-300 disabled:cursor-not-allowed"
        disabled={isPending}
      >
        {isPending ? (
          <RefreshCwIcon size={20} className="animate-spin" />
        ) : (
          textSubmit
        )}
      </button>
    </form>
  );
}
