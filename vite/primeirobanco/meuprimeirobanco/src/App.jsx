import { useState } from 'react'
import './App.css'

<Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/login/sessao" element={<LoginSessao />} />

        <Route path="/CadastroUsuario" element={<ProtectedRoute adminOnly><CadastroUsuario /></ProtectedRoute>} />
        <Route path="/Usuarios" element={<ProtectedRoute adminOnly><ListaUsuarios /></ProtectedRoute>} />
        <Route path="/Usuarios/:cpf/editar" element={<ProtectedRoute adminOnly><EditarUsuario /></ProtectedRoute>} />

        <Route path="/CadastroProduto" element={<ProtectedRoute><CadastroProduto /></ProtectedRoute>} />
        <Route path="/Produtos" element={<ProtectedRoute><ListaProdutos /></ProtectedRoute>} />
        <Route path="/Produtos/:idProdutos/editar" element={<ProtectedRoute><EditarProduto /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
 

export default App
