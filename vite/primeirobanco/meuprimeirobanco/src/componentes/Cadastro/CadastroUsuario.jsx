import React, { useState } from "react";
import "./CadastroUsuario.css";
import { ESTADOS, formatarCpf, formatarTelefone, somenteNumeros } from "../formatadores";

const FORM_INICIAL = {
  cpf: "",
  nomeUsuario: "",
  emailUsuario: "",
  senhaUsuario: "",
  telefone: "",
  endereco: "",
  bairro: "",
  cidade: "",
  estado: "",
  admin: false,
};

function CadastroUsuario() {
  const [form, setForm] = useState(FORM_INICIAL);

  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function handleChange(event) {
    const { name, type, checked, value } = event.target;

    let novoValor = type === "checkbox" ? checked : value;
    if (name === "cpf") novoValor = formatarCpf(value);
    if (name === "telefone") novoValor = formatarTelefone(value);

    setForm((prev) => ({
      ...prev,
      [name]: novoValor,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setCarregando(true);
    setMensagem("");
    setErro("");

    try {
      const token = localStorage.getItem("authToken");

      // CPF e telefone são enviados só com números
      const payload = {
        ...form,
        cpf: somenteNumeros(form.cpf),
        telefone: somenteNumeros(form.telefone),
      };

      const response = await fetch("http://192.168.0.6:3000/Usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erro ao cadastrar usuário.");
      }

      setMensagem("Usuário cadastrado com sucesso!");
      setForm(FORM_INICIAL);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="cadastro-page">
      <div className="cadastro-card">
        <h1>Criar usuário</h1>
        <p>Preencha os dados para cadastrar um novo usuário no sistema.</p>

        <form onSubmit={handleSubmit} className="cadastro-form">
          <label>
            CPF
            <input
              type="text"
              name="cpf"
              value={form.cpf}
              onChange={handleChange}
              placeholder="000.000.000-00"
              inputMode="numeric"
              maxLength={14}
              required
            />
          </label>

          <label>
            Nome
            <input
              type="text"
              name="nomeUsuario"
              value={form.nomeUsuario}
              onChange={handleChange}
              placeholder="Digite o nome"
              required
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              name="emailUsuario"
              value={form.emailUsuario}
              onChange={handleChange}
              placeholder="Digite o e-mail"
              required
            />
          </label>

          <label>
            Telefone
            <input
              type="tel"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              placeholder="(00) 00000-0000"
              inputMode="tel"
              maxLength={15}
              required
            />
          </label>

          <label>
            Endereço
            <input
              type="text"
              name="endereco"
              value={form.endereco}
              onChange={handleChange}
              placeholder="Rua, número e complemento"
              required
            />
          </label>

          <label>
            Bairro
            <input
              type="text"
              name="bairro"
              value={form.bairro}
              onChange={handleChange}
              placeholder="Digite o bairro"
              required
            />
          </label>

          <div className="linha-dupla">
            <label>
              Cidade
              <input
                type="text"
                name="cidade"
                value={form.cidade}
                onChange={handleChange}
                placeholder="Digite a cidade"
                required
              />
            </label>

            <label>
              Estado
              <select
                name="estado"
                value={form.estado}
                onChange={handleChange}
                required
              >
                <option value="">UF</option>
                {ESTADOS.map((uf) => (
                  <option key={uf} value={uf}>
                    {uf}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Senha
            <input
              type="password"
              name="senhaUsuario"
              value={form.senhaUsuario}
              onChange={handleChange}
              placeholder="Digite a senha"
              required
            />
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="admin"
              checked={form.admin}
              onChange={handleChange}
            />
            Usuário administrador
          </label>

          <button type="submit" disabled={carregando}>
            {carregando ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>

        {mensagem && <p className="sucesso">{mensagem}</p>}
        {erro && <p className="erro">{erro}</p>}
      </div>
    </div>
  );
}

export default CadastroUsuario;
