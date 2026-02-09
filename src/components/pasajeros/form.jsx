//EL EJERCICIO 9 SE HA HECHO DEL TIRON COMO EN EL EJERCICIO 8 PARA MAYOR RAPIDEZ

"use client";
import { useActionState, useEffect, useId } from "react";
import { toast } from "sonner";

export default function Form({
  action,
  pasajero,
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
      <input type="hidden" name="id" value={pasajero?.id} />
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        defaultValue={pasajero?.nombre}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      <input
        type="checkbox"
        name="bonobus"
        placeholder="Bonobus"
        defaultChecked={pasajero?.bonobus}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-md hover:cursor-pointer disabled:bg-blue-300 disabled:cursor-not-allowed"
        disabled={isPending}
      >
        {isPending ? "Procesando..." : textSubmit}
      </button>
    </form>
  );
}
