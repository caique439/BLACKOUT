import { useState } from "react";
import "./CriarCamisa.css";

const API_URL = "http://192.168.0.6:3000/Camisas";

const DESIGN_INICIAL = {
  corCamisa: "#7b52ab",
  corTexto: "#ffffff",
  textoFrente: "3º ANO A",
  nomeCostas: "SOBRENOME",
  numero: "10",
  tamanho: "M",
};

function CriarCamisa() {
  const [design, setDesign] = useState(DESIGN_INICIAL);
  const [lado, setLado] = useState("frente");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setDesign((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSalvar() {
    setSalvando(true);
    setMensagem("");
    setErro("");

    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(design),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Erro ao salvar a camisa.");
      setMensagem("Camisa salva com sucesso!");
    } catch (error) {
      setErro(error.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <main className="camisa-page">
      <section className="camisa-preview">
        <div className="lado-toggle">
          <button type="button" onClick={() => setLado("frente")} className={lado === "frente" ? "ativo" : ""}>Frente</button>
          <button type="button" onClick={() => setLado("costas")} className={lado === "costas" ? "ativo" : ""}>Costas</button>
        </div>

        <svg viewBox="0 0 300 300" className="camisa-svg">
          <path
            d="M90 20 L20 60 L45 110 L75 95 L75 280 L225 280 L225 95 L255 110 L280 60 L210 20 Q150 55 90 20 Z"
            fill={design.corCamisa}
            stroke="#00000033"
            strokeWidth="2"
          />
          {lado === "frente" ? (
            <text x="150" y="150" textAnchor="middle" fontSize="26" fontWeight="800" fill={design.corTexto}>
              {design.textoFrente}
            </text>
          ) : (
            <>
              <text x="150" y="90" textAnchor="middle" fontSize="20" fontWeight="800" fill={design.corTexto}>
                {design.nomeCostas}
              </text>
              <text x="150" y="190" textAnchor="middle" fontSize="90" fontWeight="900" fill={design.corTexto}>
                {design.numero}
              </text>
            </>
          )}
        </svg>
      </section>

      <section className="camisa-controles">
        <h2>Crie sua camisa</h2>

        <label>Cor da camisa
          <input type="color" name="corCamisa" value={design.corCamisa} onChange={handleChange} />
        </label>
        <label>Cor do texto
          <input type="color" name="corTexto" value={design.corTexto} onChange={handleChange} />
        </label>
        <label>Texto da frente
          <input name="textoFrente" value={design.textoFrente} onChange={handleChange} maxLength={20} />
        </label>
        <label>Nome nas costas
          <input name="nomeCostas" value={design.nomeCostas} onChange={handleChange} maxLength={14} />
        </label>
        <label>Número
          <input name="numero" value={design.numero} onChange={handleChange} maxLength={2} />
        </label>
        <label>Tamanho
          <select name="tamanho" value={design.tamanho} onChange={handleChange}>
            {["PP", "P", "M", "G", "GG"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>

        <button type="button" onClick={handleSalvar} disabled={salvando}>
          {salvando ? "Salvando..." : "Salvar camisa"}
        </button>

        {mensagem && <p className="sucesso">{mensagem}</p>}
        {erro && <p className="erro">{erro}</p>}
      </section>
    </main>
  );
}

export default CriarCamisa;