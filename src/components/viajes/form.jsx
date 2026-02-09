"use client";
import { RefreshCwIcon } from "lucide-react";
import { useActionState, useId, useEffect } from "react";
import { toast } from "sonner";

export default function Form({
  action,
  paciente,
  plantasIdNombre,
  medicinasIdNombre,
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
      <input type="hidden" name="id" value={paciente?.id} />
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        defaultValue={paciente?.nombre}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      <input
        type="date"
        name="fecha_nacimiento"
        placeholder="Fecha de nacimiento"
        defaultValue={
          paciente?.fecha_nacimiento?.toISOString().split("T")[0] ||
          "2000-01-01"
        }
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />

      {/* Select */}
      {disabled ? (
        <p>Grupo: {paciente?.planta?.nombre}</p>
      ) : (
        <details>
          <summary>Planta ({paciente?.planta?.nombre})</summary>
          <select
            className="w-full p-2 border border-blue-400 rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
            name="plantaId"
            key={paciente?.plantaId}
            defaultValue={paciente?.plantaId}
            size={4}
            disabled={disabled}
          >
            <option value="">Seleccionar planta</option>
            {plantasIdNombre.map((planta) => (
              <option value={planta.id} key={planta.id}>
                {planta.nombre}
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
        <p>Medicinas: {paciente?.medicinas?.map((a) => a.nombre).join(", ")}</p>
      ) : (
        <details>
          <summary>
            Medicinas ({paciente?.medicinas?.map((a) => a.nombre).join(", ")})
          </summary>

          {medicinasIdNombre?.map((medicina) => (
            <label key={medicina.id} className="block">
              <input
                type="checkbox"
                name={medicina.id}
                value={medicina.id}
                defaultChecked={paciente?.medicinas?.some(
                  (a) => a.id == medicina.id,
                )}
              />

              {medicina.nombre}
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
