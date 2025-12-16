import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [erroCpf, setErroCpf] = useState("");
  const [erroSenha, setErroSenha] = useState("");

  // === MÁSCARA DE CPF ===
  const aplicarMascaraCpf = (valor) => {
    valor = valor.replace(/\D/g, ""); // remove não-numeros

    if (valor.length <= 3) return valor;
    if (valor.length <= 6) return valor.replace(/(\d{3})(\d{1,3})/, "$1.$2");
    if (valor.length <= 9) return valor.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");

    return valor.replace(
      /(\d{3})(\d{3})(\d{3})(\d{1,2}).*/,
      "$1.$2.$3-$4"
    );
  };

  // === VALIDA CPF ===
  const validarCpf = () => {
    const somenteNumeros = cpf.replace(/\D/g, ""); // tira . e -

    if (somenteNumeros.length !== 11) {
      setErroCpf("Digite um CPF válido (11 números).");
      return false;
    }

    setErroCpf("");
    return true;
  };

  // === VALIDA SENHA ===
  const validarSenha = () => {
    const temLetra = /[a-zA-Z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);

    if (!(temLetra && temNumero)) {
      setErroSenha("A senha deve conter letras e números.");
      return false;
    }

    setErroSenha("");
    return true;
  };

  // === QUANDO CLICA NO LOGIN ===
  const handleLogin = () => {
    const cpfValido = validarCpf();
    const senhaValida = validarSenha();

    if (!cpfValido || !senhaValida) return;

    window.location.href = "/chat";
  };

  return (
    <div className="login-page">

      {/* FUNDO */}
      <img src="/wallpaper.png" className="login-bg" alt="Background" />

      {/* CONTEÚDO PRINCIPAL */}
      <div className="login-container">

        <h1 className="login-title">Login</h1>
        <p className="login-subtitle">Digite seus dados de acesso abaixo.</p>

        {/* CPF */}
        <div className="input-group">
          <input
            type="text"
            placeholder="CPF*"
            maxLength={14}  // máscara + pontos
            value={cpf}
            onChange={(e) => setCpf(aplicarMascaraCpf(e.target.value))}
          />
        </div>
        {erroCpf && <p className="error-text">{erroCpf}</p>}

        {/* SENHA */}
        <div className="input-group">
          <input
            type="password"
            placeholder="Senha*"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>
        {erroSenha && <p className="error-text">{erroSenha}</p>}

        <a href="#" className="forgot-password">Esqueceu sua senha?</a>

        <button className="login-btn" onClick={handleLogin}>
          LOGIN
        </button>

        <p className="register-text">
          Novo aqui?{" "}
          <Link to="/cadastro" className="register-link">
            Cadastre-se
          </Link>
        </p>
      </div>

      {/* LOGO THÉMIS */}
      <div className="login-footer-logo">
        <img src="/themis tl login.png" alt="Thémis" />
        <h1>Thémis A.I</h1>
      </div>

    </div>
  );
}
