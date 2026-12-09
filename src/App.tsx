// Importa la página que contiene la interfaz principal de gestión de productos.
import { ProductsPage } from "./pages/ProductsPage";

// Declara el componente raíz de la aplicación.
export function App() {
  // Devuelve la página principal para que React la dibuje en el navegador.
  return <ProductsPage />;
}

// Exporta también como valor predeterminado para permitir la importación sin llaves.
export default App;
