import React, { useState, useRef, useEffect } from "react";
import "./ChatWindow.css";

export default function ChatWindow() {
  const idioma = localStorage.getItem("idioma") || "pt";

  const textos = {
    pt: {
      ajuda: "Como posso ajudar?",
      sim: "SIM",
      nao: "NÃO",
      saude: "Saúde",
      moradia: "Auxílio Moradia",
      emprego: "Emprego",
      digite: "Digite aqui...",
      enviar: "Enviar",
      voltar: "← Voltar ao menu",
      encerrar: "Encerrar chat",
      fim: (nome) => `Até logo, ${nome || "cidadão"}! O atendimento foi encerrado 💜`,
    },
    en: {
      ajuda: "How can I help you?",
      sim: "YES",
      nao: "NO",
      saude: "Health",
      moradia: "Housing Assistance",
      emprego: "Jobs",
      digite: "Type here...",
      enviar: "Send",
      voltar: "← Back to menu",
      encerrar: "End chat",
      fim: (nome) => `Goodbye, ${nome || "citizen"}! The service has ended 💜`,
    },
    es: {
      ajuda: "¿Cómo puedo ayudarte?",
      sim: "SÍ",
      nao: "NO",
      saude: "Salud",
      moradia: "Ayuda de Vivienda",
      emprego: "Empleo",
      digite: "Escribe aquí...",
      enviar: "Enviar",
      voltar: "← Volver al menú",
      encerrar: "Finalizar chat",
      fim: (nome) => `Hasta luego, ${nome || "ciudadano"}! El servicio ha finalizado 💜`,
    },
  };

  const t = textos[idioma];

  const [view, setView] = useState("chat");
  const [step, setStep] = useState("start");
  const [inputValue, setInputValue] = useState("");
  const [accessibleMode, setAccessibleMode] = useState(false);
  const [userName, setUserName] = useState("");
  const [sessionName, setSessionName] = useState("");

  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: `Olá! Nós seguimos a LGPD. Para continuar, você aceita os Termos de Uso e nossa Política de Privacidade?`,
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text, from = "bot") => {
    setMessages((prev) => [...prev, { from, text }]);
  };

  const goTo = (next) => {
    switch (next) {
      case "menu":
        sendMessage(t.ajuda);
        setStep("menu");
        break;

      case "fim":
        sendMessage(t.fim(sessionName || userName));
        setStep("end");
        break;

      case "saude_nome":
        sendMessage("Por favor, me informe seu nome completo.");
        setStep("saude_nome");
        break;

      case "emprego_nome":
        sendMessage("Por favor, me informe seu nome completo.");
        setStep("emprego_nome");
        break;

      case "moradia_nome":
        sendMessage("Por favor, me informe seu nome completo.");
        setStep("moradia_nome");
        break;

      case "saude_final":
      case "emprego_final":
      case "moradia_final":
        sendMessage("Obrigada! Em breve entraremos em contato.");
        setStep("opcoes_finais");
        break;

      default:
        break;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;

    sendMessage(text, "user");

    if (
      step === "saude_nome" ||
      step === "emprego_nome" ||
      step === "moradia_nome"
    ) {
      setUserName(text);
      setSessionName(text);
      goTo(`${step.split("_")[0]}_final`);
    }

    setInputValue("");
  };

  if (view === "config") {
    return (
      <div className="config-page">
        <h2>Configurações</h2>
        <p>Idioma selecionado: {idioma.toUpperCase()}</p>
        <button onClick={() => setView("chat")}>Voltar</button>
      </div>
    );
  }

  return (
    <div className={`chat-page ${accessibleMode ? "accessible-mode" : ""}`}>
      <header className="chat-header">
        <h1>Thémis A.I</h1>
        <div className="header-icons">
          <div className="icon" onClick={() => setView("config")}>•••</div>
          <div className="icon" onClick={() => setAccessibleMode(!accessibleMode)}>👁</div>
          <div className="icon" onClick={() => goTo("fim")}>✖</div>
        </div>
      </header>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`message ${m.from}`}>
              <div className="bubble" dangerouslySetInnerHTML={{ __html: m.text }} />
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {step === "start" && (
          <div className="button-group">
            <button onClick={() => goTo("menu")}>{t.sim}</button>
            <button onClick={() => goTo("fim")}>{t.nao}</button>
          </div>
        )}

        {step === "menu" && (
          <div className="button-group">
            <button onClick={() => goTo("saude_nome")}>{t.saude}</button>
            <button onClick={() => goTo("moradia_nome")}>{t.moradia}</button>
            <button onClick={() => goTo("emprego_nome")}>{t.emprego}</button>
          </div>
        )}

        {(step.includes("nome")) && (
          <>
            <form onSubmit={handleSubmit} className="chat-input">
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t.digite}
              />
              <button type="submit">{t.enviar}</button>
            </form>
            <button onClick={() => goTo("menu")}>{t.voltar}</button>
          </>
        )}

        {step === "opcoes_finais" && (
          <button onClick={() => goTo("fim")}>{t.encerrar}</button>
        )}
      </div>
    </div>
  );
}
