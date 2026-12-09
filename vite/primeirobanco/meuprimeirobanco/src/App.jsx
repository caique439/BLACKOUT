import "./App.css";
import { useMemo, useState } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import Login from "./Componentes/Login/Login";
import CadastroUsuario from "./Componentes/Cadastro/CadastroUsuario";
import ListaUsuarios from "./Componentes/ListaUsuarios/ListaUsuarios";
import EditarUsuario from "./Componentes/EditarUsuario/EditarUsuario";
import CriarCamisa from "./Componentes/CriarCamisa/CriarCamisa";

function getUsuarioSessao() {
  try {
    const usuario = localStorage.getItem("usuarioLogado");
    return usuario ? JSON.parse(usuario) : null;
  } catch {
    return null;
  }
}

function ProtectedRoute({ children, adminOnly = false }) {
  const usuario = getUsuarioSessao();

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !usuario.admin) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(() => getUsuarioSessao());

  const usuarioAtual = useMemo(() => usuarioLogado, [usuarioLogado]);

  function handleLogin({ usuario, token }) {
    localStorage.setItem("authToken", token);
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    setUsuarioLogado(usuario);
  }

  function handleLogout() {
    localStorage.removeItem("authToken");
    localStorage.removeItem("usuarioLogado");
    setUsuarioLogado(null);
  }

  return (
    <>
    <div className="titulo">
      <h1>O melhor site para criar as melhores camisas.</h1>
      <h2>Desde camisas para trabalho até camisas para competições!</h2>
    </div>


    <nav className="app-nav">
          <Link to="/login">Login</Link>  
          <Link to="/CadastroUsuario">Cadastro</Link>
    </nav>

      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        <Route path="/criar-camisa"
        element={<ProtectedRoute><CriarCamisa /></ProtectedRoute>}></Route>
        

        <Route path="/CadastroUsuario" element={<CadastroUsuario />} />
        <Route path="/Usuarios" element={<ProtectedRoute adminOnly><ListaUsuarios /></ProtectedRoute>} />
        <Route path="/Usuarios/:cpf/editar" element={<ProtectedRoute adminOnly><EditarUsuario /></ProtectedRoute>} />


        
      </Routes>

   
    </>
  );
}

export default App;