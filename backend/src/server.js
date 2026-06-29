const express = require("express");
const cors = require("cors");
require("dotenv").config();

const libroroutes = require("./routes/libroroutes");
const { probarConexion } = require("./controllers/liblocontrollers");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Sistema de Libros funcionando");
});

app.get("/api/test-db", probarConexion);
app.use("/api/libros", libroroutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
