import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CadastroSucesso.css";

export default function CadastroSucesso() {
  const [idioma, setIdioma] = useState("");
  const navigate = useNavigate();

  const handleStartChat = async () => {
    if (!idioma.trim()) {
      alert("Por favor, informe seu idioma.");
      return;
    }

    const cpf = localStorage.getItem("cpf");

    try {
      await fetch("http://localhost:3333/api/language", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cpf,
          idioma: idioma.toLowerCase(),
        }),
      });

      // salva localmente para usar no ChatWindow
      localStorage.setItem("idioma", idioma.toLowerCase());

      navigate("/chat");
    } catch (error) {
      console.error("Erro ao salvar idioma:", error);
      alert("Erro ao salvar idioma.");
    }
  };

  return (
    <div className="sucesso-page">
      <div className="sucesso-card">
        <h1 className="sucesso-title">Cadastro concluído com sucesso!</h1>
        <p className="sucesso-subtitle">Informe aqui seu idioma:</p>

        <input
          className="sucesso-input"
          placeholder="idioma"
          value={idioma}
          onChange={(e) => setIdioma(e.target.value)}
        />

        <button className="sucesso-btn" onClick={handleStartChat}>
          iniciar chat
        </button>
      </div>
    </div>
  );
}
