import { useState } from 'react'
import './App.css'

const vazio = { nome: '', email: '', telefone: '', senha: '' }

function App() {
  const [form, setForm] = useState(vazio)
  const [status, setStatus] = useState({ tipo: 'parado', mensagem: '' })

  function alterar(e) {
    const { name, value } = e.target
    setForm((atual) => ({ ...atual, [name]: value }))
  }

  async function enviar(e) {
    e.preventDefault()
    setStatus({ tipo: 'enviando', mensagem: '' })

    try {
      const resposta = await fetch('/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const dados = await resposta.json().catch(() => ({}))

      if (!resposta.ok) {
        setStatus({
          tipo: 'erro',
          mensagem: dados.error || 'Não foi possível salvar. Tente novamente.',
        })
        return
      }

      setStatus({ tipo: 'sucesso', mensagem: `Conta criada para ${dados.nome}.` })
      setForm(vazio)
    } catch {
      setStatus({
        tipo: 'erro',
        mensagem:
          'Não consegui falar com o servidor. Confira se o backend está rodando na porta 3000.',
      })
    }
  }

  const enviando = status.tipo === 'enviando'

  return (
    <main className="pagina">
      <form className="cadastro" onSubmit={enviar}>
        <h1>Criar conta</h1>
        <p className="apoio">Cadastre-se para montar e salvar suas camisas.</p>

        <label htmlFor="nome">Nome</label>
        <input id="nome" name="nome" type="text" autoComplete="name"
          maxLength={100} required value={form.nome} onChange={alterar} />

        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email"
          maxLength={250} required value={form.email} onChange={alterar} />

        <label htmlFor="telefone">Telefone (opcional)</label>
        <input id="telefone" name="telefone" type="tel" autoComplete="tel"
          maxLength={20} value={form.telefone} onChange={alterar} />

        <label htmlFor="senha">Senha</label>
        <input id="senha" name="senha" type="password" autoComplete="new-password"
          minLength={6} maxLength={100} required value={form.senha} onChange={alterar} />

        <button type="submit" disabled={enviando}>
          {enviando ? 'Salvando…' : 'Criar conta'}
        </button>

        <p className={`status ${status.tipo}`} role="status" aria-live="polite">
          {status.mensagem}
        </p>
      </form>
    </main>
  )
}


  <div className='barraLateral'>
    <div className='bloco1'></div>
    <div className='bloco2'></div>
  </div>


export default App
