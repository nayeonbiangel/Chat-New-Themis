import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cadastro.css";

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // ===== MÁSCARA DE CPF =====
  function formatarCPF(valor) {
    let v = valor.replace(/\D/g, ""); // remove tudo que não é número

    if (v.length > 11) v = v.slice(0, 11);

    if (v.length >= 3) v = v.replace(/(\d{3})(\d)/, "$1.$2");
    if (v.length >= 6) v = v.replace(/(\d{3})(\d)/, "$1.$2");
    if (v.length >= 9) v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    return v;
  }

  // ===== VALIDAÇÃO =====
  function validarFormulario() {
    // EMAIL
    if (!email) return "O email é obrigatório.";

    const emailValido =
      email.endsWith("@gmail.com") || email.endsWith("@hotmail.com");

    if (!emailValido)
      return "Use um email válido: @gmail.com ou @hotmail.com";

    // CPF
    if (!cpf) return "O CPF é obrigatório.";

    const cpfLimpo = cpf.replace(/\D/g, "");

    if (cpfLimpo.length !== 11) return "O CPF deve conter 11 números.";

    // SENHA
    if (!senha) return "A senha é obrigatória.";

    const senhaValida =
      senha.length >= 6 && /[a-zA-Z]/.test(senha) && /[0-9]/.test(senha);

    if (!senhaValida)
      return "A senha deve ter no mínimo 6 caracteres com letras e números.";

    return "";
  }

  // ===== SUBMIT =====
  function handleSubmit() {
    const erro = validarFormulario();

    if (erro) {
      setError(erro);
      return;
    }

    setError("");

    // Sucesso → IR PARA A TELA DE SUCESSO
    navigate("/cadastro-sucesso");
  }

  return (
    <div className="cadastro-page">
      <div className="cadastro-card">
        <h1 className="cadastro-title">Crie seu cadastro</h1>

        {/* ERRO */}
        {error && <p className="cadastro-error">{error}</p>}

        {/* EMAIL */}
        <div className="cadastro-input-group">
          <input
            type="email"
            placeholder="Digite aqui seu email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* CPF COM MÁSCARA */}
        <div className="cadastro-input-group">
          <input
            type="text"
            placeholder="Digite aqui seu CPF"
            value={cpf}
            maxLength={14}
            onChange={(e) => setCpf(formatarCPF(e.target.value))}
          />
        </div>

        {/* SENHA */}
        <div className="cadastro-input-group">
          <input
            type="password"
            placeholder="Crie sua senha"
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        <button className="cadastro-btn" onClick={handleSubmit}>
          Cadastre-se
        </button>
      </div>
    </div>
  );
}

await fetch("http://localhost:3333/api/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email,
    cpf: cpf.replace(/\D/g, ""),
    senha
  })
});

// depois de sucesso
localStorage.setItem("cpf", cpf.replace(/\D/g, ""));
window.location.href = "/cadastro-sucesso";
