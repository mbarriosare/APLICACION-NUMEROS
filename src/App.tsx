import { Routes, Route, NavLink } from "react-router-dom";
import { ImageComponent } from "./components/ImageComponent";
import { History } from "./components/History";

function App() {
  return (
    <>
      {/* Barra de navegación */}
      <nav className="p-4 bg-indigo-600 text-white flex gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "font-bold underline" : "hover:underline"
          }
        >
          Formulario
        </NavLink>
        <NavLink
          to="/history"
          className={({ isActive }) =>
            isActive ? "font-bold underline" : "hover:underline"
          }
        >
          Historial
        </NavLink>
      </nav>

      {/* Rutas */}
      <Routes>
        <Route path="/" element={<ImageComponent />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </>
  );
}

export default App;
