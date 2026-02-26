
import { useState } from 'react';
import './App.css'
import ConsumoApi from './components/ConsumoApi'
import Formulario from './components/Formulario'
import { Routes, Route } from "react-router";
import { Contacto } from './components/Contacto';
import { Nav } from './components/Nav';


function App() {
  const [usuario, setUsuario] = useState(null);
  const cerrarSesion = () => {
        setUsuario(null);
  }

  return (
    <>
    <Nav
      usuario = {usuario}
    />
      <Routes>
        <Route path="/" element={<Formulario onLogin={setUsuario} />} />
        <Route
          path="/gatos"
          element={
            usuario ? (
              <ConsumoApi
                nombre={usuario.nombre}
                apellido={usuario.apellido}
                cerrarSesion={cerrarSesion}
              />
            ) : null
          }
        />

        <Route path="/contacto" element={<Contacto usuario={usuario}/>} />
      </Routes>
    </>
  );
}

export default App
