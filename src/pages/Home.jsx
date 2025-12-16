import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-page">

      {/* ===== HEADER ===== */}
      <header className="home-header">

        {/* ESQUERDA: Barra de pesquisa + logo */}
        <div className="header-left">

          <div className="header-search">
            <img src="/icone de pesquisa.png" alt="Pesquisar" className="search-icon" />
            <input type="text" placeholder="Pesquisar..." />
          </div>

          <img src="/themixx.png" alt="Thémis" className="header-bot-icon" />

        </div>

        {/* DIREITA: Texto Thémis A.I */}
        <h1 className="header-title">Thémis A.I</h1>

      </header>

      {/* ===== DECORAÇÃO ===== */}
      <img
        src="/themis tela principal.png"
        alt="Decoração"
        className="decor-circle"
      />

      {/* ===== CONTEÚDO ===== */}
      <div className="home-content">

        <p className="acesso-text">*Acesse através do chat:</p>

        {/* ===== SERVIÇOS ===== */}
        <div className="services">

          {/* TRIAGEM */}
          <div className="service-item">
            <div className="service-icon-wrapper">
              <img src="/circulo roxo escuro.png" className="service-bg" alt="" />
              <img src="/triagem.png" alt="Triagem" className="service-icon" />
            </div>
            <p>Triagem</p>
          </div>

          {/* AUXÍLIO MORADIA */}
          <div className="service-item">
            <div className="service-icon-wrapper">
              <img src="/circulo roxo escuro.png" className="service-bg" alt="" />
              <img src="/auxilio moradia.png" alt="Auxílio Moradia" className="service-icon" />
            </div>
            <p>Auxílio Moradia</p>
          </div>

          {/* EMPREGO */}
          <div className="service-item">
            <div className="service-icon-wrapper">
              <img src="/circulo roxo escuro.png" className="service-bg" alt="" />
              <img src="/emprego.png" alt="Emprego" className="service-icon" />
            </div>
            <p>Emprego</p>
          </div>

        </div>
<button 
  onClick={() => window.location.href = "/login"}
className="home-login-btn">LOGIN</button>

      </div> {/* FECHA home-content */}

      {/* ===== QUEM SOMOS ===== */}
      <div className="quem-somos-box">
        <h2>Quem Somos</h2>
        <p>
          A Thémis nasceu com o propósito de unir tecnologia, acessibilidade e impacto social,
          criando soluções que simplificam processos e ampliam oportunidades. Nossa história é
          marcada pela vontade de transformar desafios em resultados concretos, sempre com foco
          na inovação e no lado humano de cada projeto.

          Nossa Missão é facilitar o acesso à informação e promover a inclusão,
          desenvolvendo ferramentas que gerem valor real para pessoas e organizações.

          Nossa Visão é ser referência em soluções digitais que combinam inovação,
          ética e responsabilidade social.

          Nosso Propósito: gerar impacto positivo, aproximando pessoas e organizações
          por meio da tecnologia com inclusão e responsabilidade.
        </p>
      </div>

      {/* BOTÃO LOGIN */}
  <button 
  className="home-login-btn"
  onClick={() => window.location.href = "/login"}
>
  LOGIN
</button>



    </div>
  );
}
