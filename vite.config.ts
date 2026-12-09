// Importa el helper que valida y completa la configuración de Vite.
import { defineConfig } from "vite";
// Importa el complemento que integra la transformación de React con Vite.
import react from "@vitejs/plugin-react";
// Importa el complemento que procesa Tailwind CSS durante el desarrollo y la compilación.
import tailwindcss from "@tailwindcss/vite";

// Exporta la configuración que Vite carga al iniciar el servidor o compilar.
export default defineConfig({
  // Registra los complementos de React y Tailwind para este proyecto.
  plugins: [react(), tailwindcss()],
});
