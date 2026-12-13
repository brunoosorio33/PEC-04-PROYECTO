
import "dotenv/config";

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import {
  notFound,
  errorHandler,
} from "./middlewares/errorMiddleware.js";

const app = express();

app.use(
  cors({
    origin: [
      "https://pecproyecto.vercel.app",
      "http://localhost:5173",
    ],
  })
);

app.use(express.json());

// Conexión a MongoDB antes de atender las peticiones
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// Ruta principal: prueba de versión desplegada
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BACKEND ARCHIVE COFFEE NUEVO",
    version: "PRUEBA-1",
  });
});

// Rutas de productos
app.use("/api/products", productRoutes);

// Gestión de errores
app.use(notFound);
app.use(errorHandler);

// Arranque del servidor en local
if (!process.env.VERCEL) {
  const startServer = async () => {
    try {
      await connectDB();

      app.listen(5000, () => {
        console.log("Servidor Express funcionando en el puerto 5000");
      });
    } catch (error) {
      console.error("Error al iniciar el servidor:", error.message);
    }
  };

  startServer();
}

export default app;
