import "dotenv/config";

import express from "express";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import {
  notFound,
  errorHandler,
} from "./middlewares/errorMiddleware.js";


const app = express();

const PORT = Number(process.env.PORT) || 5000;

app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API Archive Coffee funcionando correctamente",
  });
});

app.use("/api/products", productRoutes);

app.use(notFound);

app.use(errorHandler);

const startServer = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("No se ha configurado MONGODB_URI en el archivo .env");
    }

    await connectDB();

    app.listen(PORT, () => {
      console.log(`Servidor Express funcionando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error.message);
    process.exit(1);
  }
};

startServer();
