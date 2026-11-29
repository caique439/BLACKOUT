import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import "./EditarUsuario.css";
import "./EditarUsuario.css";
import { ESTADOS, formatarTelefone, somenteNumeros } from "../formatadores";

const API_URL = "http://192.168.0.6:3000/Usuarios";

function EditarUsuario() {
  const { cpf } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nomeUsuario: "",
    emailUsuario: "",
    senhaUsuario: "",
    telefone: "",
    endereco: "",
    bairro: "",
    cidade: "",
    estado: "",
  });
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarUsuario() {
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(`${API_URL}/${encodeURIComponent(cpf)}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Não foi possível carregar o usuário.");
        }

        setForm({
          nomeUsuario: data.nomeUsuario || "",
          emailUsuario: data.emailUsuario || "",
          senhaUsuario: data.senhaUsuario || "",
          telefone: formatarTelefone(data.telefone || ""),
          endereco: data.endereco || "",
          bairro: data.bairro || "",
          cidade: data.cidade || "",
          estado: data.estado || "",
        });
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarUsuario();
  }, [cpf]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "telefone" ? formatarTelefone(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSalvando(true);
    setErro("");

    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`${API_URL}/${encodeURIComponent(cpf)}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          telefone: somenteNumeros(form.telefone),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Não foi possível atualizar o usuário.");
      }

      navigate("/Usuarios");
    } catch (error) {
      setErro(error.message);
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return <main className="editar-page"><p>Carregando usuário...</p></main>;
  }

  return (
    <main className="editar-page">
      <section className="editar-card">
        <Link className="back-link" to="/Usuarios">Voltar para usuários</Link>
        <p className="eyebrow">Editar cadastro</p>
        <h1>Atualizar usuário</h1>
        <p className="cpf-label">CPF: {cpf}</p>

        {erro && <p className="status-message erro">{erro}</p>}

        {!erro && (
          <form onSubmit={handleSubmit} className="editar-form">
            <label>
              Nome
              <input name="nomeUsuario" value={form.nomeUsuario} onChange={handleChange} required />
            </label>
            <label>
              E-mail
              <input type="email" name="emailUsuario" value={form.emailUsuario} onChange={handleChange} required />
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
              <input name="endereco" value={form.endereco} onChange={handleChange} required />
            </label>
            <label>
              Bairro
              <input name="bairro" value={form.bairro} onChange={handleChange} required />
            </label>

            <div className="linha-dupla">
              <label>
                Cidade
                <input name="cidade" value={form.cidade} onChange={handleChange} required />
              </label>
              <label>
                Estado
                <select name="estado" value={form.estado} onChange={handleChange} required>
                  <option value="">UF</option>
                  {ESTADOS.map((uf) => (
                    <option key={uf} value={uf}>{uf}</option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              Senha
              <input type="password" name="senhaUsuario" value={form.senhaUsuario} onChange={handleChange} required />
            </label>
            <button type="submit" disabled={salvando}>
              {salvando ? "Salvando..." : "Salvar alterações"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

export default EditarUsuario;
