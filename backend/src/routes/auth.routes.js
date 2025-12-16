import { Router } from "express";

const router = Router();

// "Banco" em memória (temporário)
const users = [];

/* ============================
   CADASTRO
============================ */
router.post("/register", (req, res) => {
  const { email, cpf, senha } = req.body;

  // Validações
  if (!email || !cpf || !senha) {
    return res.status(400).json({ error: "Dados incompletos" });
  }

  if (!email.endsWith("@gmail.com") && !email.endsWith("@hotmail.com")) {
    return res.status(400).json({ error: "Email inválido" });
  }

  if (cpf.length !== 11) {
    return res.status(400).json({ error: "CPF inválido" });
  }

  if (!/[a-zA-Z]/.test(senha) || !/[0-9]/.test(senha)) {
    return res.status(400).json({ error: "Senha fraca" });
  }

  const userExists = users.find(u => u.cpf === cpf);
  if (userExists) {
    return res.status(400).json({ error: "Usuário já cadastrado" });
  }

  users.push({
    email,
    cpf,
    senha,
    idioma: null
  });

  return res.status(201).json({ message: "Cadastro realizado com sucesso" });
});

/* ============================
   SALVAR IDIOMA
============================ */
router.post("/language", (req, res) => {
  const { cpf, idioma } = req.body;

  const user = users.find(u => u.cpf === cpf);

  if (!user) {
    return res.status(404).json({ error: "Usuário não encontrado" });
  }

  user.idioma = idioma;

  return res.json({
    message: "Idioma salvo com sucesso",
    idioma
  });
});

export default router;
