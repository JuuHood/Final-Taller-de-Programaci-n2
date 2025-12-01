// server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import morgan from "morgan";

import productoRouter from "./routes/productoRoutes.js";



const app = express();

app.use(
  morgan(":method :url :status :res[content-length] - :response-time ms")
);

app.use(express.json());
app.use(express.static("public"));

// Productos
app.use("/api/v1/productos", productoRouter);

 

app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.use((req, res) => {
  res.status(404).json({
    statusCode: 404,
    error: "Ruta no encontrada",
  });
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "localhost";

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://${HOST}:${PORT}`);
});
