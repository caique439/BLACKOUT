import "./App.css";
import { useMemo, useState } from "react";

import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const navigate = useNavigate();
  // ...
  onLogin?.({ usuario: data.usuario, token: data.token });
  navigate("/criar-camisa");
}

import Login from "./Componentes/Login/Login";
import CadastroUsuario from "./Componentes/Cadastro/CadastroUsuario";
import ListaUsuarios from "./Componentes/ListaUsuarios/ListaUsuarios";
import EditarUsuario from "./Componentes/EditarUsuario/EditarUsuario";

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
    
    <nav className="app-nav">
          <Link to="/login">Login</Link>  
          <Link to="/CadastroUsuario">Cadastro</Link>
    </nav>

      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        <Route path="/CadastroUsuario" element={<CadastroUsuario />} />
        <Route path="/Usuarios" element={<ProtectedRoute adminOnly><ListaUsuarios /></ProtectedRoute>} />
        <Route path="/Usuarios/:cpf/editar" element={<ProtectedRoute adminOnly><EditarUsuario /></ProtectedRoute>} />


        
      </Routes>

   
    </>
  );
}

export default App;