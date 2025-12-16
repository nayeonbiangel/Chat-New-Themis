import { createContext, useContext, useState, useEffect } from "react";

// CONTEXTO
const LanguageContext = createContext();

// PROVIDER
export function LanguageProvider({ children }) {
  const [idioma, setIdioma] = useState("pt");

  // Carrega o idioma salvo no localStorage
  useEffect(() => {
    const salvo = localStorage.getItem("idiomaSelecionado");
    if (salvo) {
      setIdioma(salvo);
    }
  }, []);

  // Atualiza idioma global + localStorage
  const mudarIdioma = (novoIdioma) => {
    setIdioma(novoIdioma);
    localStorage.setItem("idiomaSelecionado", novoIdioma);
  };

  return (
    <LanguageContext.Provider value={{ idioma, mudarIdioma }}>
      {children}
    </LanguageContext.Provider>
  );
}

// HOOK PARA USAR O IDIOMA EM QUALQUER COMPONENTE
export function useLanguage() {
  return useContext(LanguageContext);
}
