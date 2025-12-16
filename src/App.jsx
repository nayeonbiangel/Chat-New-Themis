import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import CadastroSucesso from "./pages/CadastroSucesso";
import ChatWindow from "./components/ChatWindow";


import { LanguageProvider } from "./context/LanguageContext"; // << ADICIONADO

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/cadastro-sucesso" element={<CadastroSucesso />} />
          <Route path="/chat" element={<ChatWindow />} />
        


        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
