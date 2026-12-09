// Importa StrictMode, que ayuda a detectar ciertos problemas durante el desarrollo.
import { StrictMode } from "react";
// Importa la función que conecta una aplicación React con un elemento del HTML.
import { createRoot } from "react-dom/client";
// Carga los estilos globales y las utilidades de Tailwind.
import "./index.css";
// Importa el componente raíz que se montará en la página.
import App from "./App";

// Busca el elemento con id "root" y crea allí el punto de montaje de React.
// El signo ! indica a TypeScript que confiamos en que ese elemento existe en index.html.
createRoot(document.getElementById("root")!).render(
  // Activa comprobaciones adicionales de React mientras se desarrolla la aplicación.
  <StrictMode>
    {/* Dibuja el componente raíz y todos sus componentes descendientes. */}
    <App />
  </StrictMode>,
);
