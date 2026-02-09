"use client";
import { useActionState, useEffect, useId } from "react";
import { toast } from "sonner";

export default function Form({
  action,
  planta,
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
      <input type="hidden" name="id" value={planta?.id} />
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        defaultValue={planta?.nombre}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      <input
        type="text"
        name="jefe_planta"
        placeholder="Jefe de Planta"
        defaultValue={planta?.jefe_planta}
        disabled={disabled}
        className="p-2 border rounded-md dark:bg-slate-800 dark:text-white dark:border-slate-600"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-md hover:cursor-pointer disabled:bg-blue-300 disabled:cursor-not-allowed"
        disabled={isPending}
      >
        {isPending ? <p className="animate-ping">Procesando...</p> : textSubmit}
      </button>
    </form>
  );
}
