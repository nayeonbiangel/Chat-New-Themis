import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);

const PORT = 3333;
app.listen(PORT, () => {
  console.log(`✅ API rodando na porta ${PORT}`);
});
