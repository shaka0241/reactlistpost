// Define los textos y la acción opcional que puede mostrar una alerta.
interface ErrorAlertProps {
  // Título opcional; si no se proporciona, se usará el valor predeterminado.
  title?: string;
  // Descripción concreta del problema ocurrido.
  message: string;
  // Función opcional que se ejecuta al pulsar el botón de reintento.
  onRetry?: () => void;
}

// Muestra un error accesible y, si se solicita, un botón para volver a intentar.
export function ErrorAlert({
  title = "Ocurrió un problema",
  message,
  onRetry,
}: ErrorAlertProps) {
  // El atributo role permite que tecnologías de asistencia anuncien la alerta.
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
    >
      {/* Coloca el texto del aviso y el botón en una composición adaptable. */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Agrupa el título y el detalle del error. */}
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-0.5 text-sm text-red-700">{message}</p>
        </div>

        {/* Solo renderiza el botón si el componente recibió una función de reintento. */}
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="shrink-0 cursor-pointer rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
          >
            {/* Ejecuta la función recibida cuando se activa el botón. */}
            {/* Nombre visible de la acción de recuperación. */}
            Reintentar
          </button>
        )}
      </div>
    </div>
  );
}
