
import { randomUUID } from "node:crypto";
import Product from "../models/Product.js";

// ==========================================
// DIAGNÓSTICO DEL MODELO
// ==========================================

console.log("========== MODELO CARGADO ==========");
console.log("Controlador:", import.meta.url);
console.log("Modelo:", Product.modelName);

console.log("REQUISITOS:", {
  _id: Product.schema.path("_id")?.isRequired,
  id: Product.schema.path("id")?.isRequired,
  fecha: Product.schema.path("fecha_creacion.date")?.isRequired,
  usuario: Product.schema.path("usuario_creador_id")?.isRequired,
});

// ==========================================
// GET: OBTENER TODOS LOS PRODUCTOS
// ==========================================

const getAllProducts = async (req, res, next) => {
  try {
    const filtrosPermitidos = {
      nombre: "texto",
      descripcion: "texto",
      origen: "texto",
      tipo_tueste: "texto",
      precio: "numero",
      formato_gramos: "numero",
      stock: "numero",
      disponible: "booleano",
    };

    const filtros = {};

    for (const [campo, valor] of Object.entries(req.query)) {
      if (!filtrosPermitidos[campo]) {
        return res.status(400).json({
          success: false,
          message: `Filtro no válido: ${campo}`,
        });
      }

      if (filtrosPermitidos[campo] === "texto") {
        if (typeof valor !== "string" || !valor.trim()) {
          return res.status(400).json({
            success: false,
            message: `Valor no válido para ${campo}`,
          });
        }

        filtros[campo] = {
          $regex: valor.trim(),
          $options: "i",
        };
      }

      if (filtrosPermitidos[campo] === "numero") {
        const numero = Number(valor);

        if (valor === "" || !Number.isFinite(numero)) {
          return res.status(400).json({
            success: false,
            message: `El campo ${campo} debe ser un número`,
          });
        }

        filtros[campo] = numero;
      }

      if (filtrosPermitidos[campo] === "booleano") {
        if (valor !== "true" && valor !== "false") {
          return res.status(400).json({
            success: false,
            message: `${campo} debe ser true o false`,
          });
        }

        filtros[campo] = valor === "true";
      }
    }

    const products = await Product.find(filtros).sort({
      "fecha_creacion.date": -1,
    });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET: BUSCAR PRODUCTO POR ID
// ==========================================

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Producto no encontrado",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// POST: CREAR PRODUCTO
// ==========================================

const createProduct = async (req, res, next) => {
  try {
    console.log("PRUEBA: CONTROLADOR CREATE PRODUCT EJECUTADO");
    console.log("========== PRUEBA DE CREACIÓN ==========");

    console.log("Controlador utilizado:", import.meta.url);

    // Generar identificador único
    const identificador = randomUUID();

    // Preparar los datos del producto
    const datosProducto = {
      ...req.body,
      _id: identificador,
      id: identificador,
      fecha_creacion: {
        date: new Date(),
      },
    };

    console.log("DATOS RECIBIDOS:", req.body);
    console.log("DATOS PREPARADOS:", datosProducto);

    // Comprobar los requisitos del modelo
    const productoTemporal = new Product(datosProducto);

    const errorValidacion = productoTemporal.validateSync();

    console.log("RESULTADO DE VALIDACIÓN:", errorValidacion || "VALIDACIÓN CORRECTA");

    console.log("REQUISITOS ACTUALES:", {
      _id: Product.schema.path("_id")?.isRequired,
      id: Product.schema.path("id")?.isRequired,
      fecha: Product.schema.path("fecha_creacion.date")?.isRequired,
      usuario: Product.schema.path("usuario_creador_id")?.isRequired,
    });

    // Si hay errores de validación, devolverlos
    if (errorValidacion) {
      return res.status(400).json({
        success: false,
        message: "Error de validación del producto",
        error: errorValidacion.message,
      });
    }

    // Guardar en MongoDB
    const newProduct = await Product.create(datosProducto);

    res.status(201).json({
      success: true,
      message: "Café creado correctamente",
      data: newProduct,
    });
  } catch (error) {
    console.error("ERROR AL CREAR EL CAFÉ:", error);
    next(error);
  }
};

// ==========================================
// PUT: ACTUALIZAR PRODUCTO
// ==========================================

const updateProduct = async (req, res, next) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Producto no encontrado",
      });
    }

    res.status(200).json({
      success: true,
      message: "Producto actualizado correctamente",
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE: ELIMINAR PRODUCTO
// ==========================================

const deleteProduct = async (req, res, next) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Producto no encontrado",
      });
    }

    res.status(200).json({
      success: true,
      message: "Café eliminado correctamente",
      data: deletedProduct,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// EXPORTAR CONTROLADORES
// ==========================================

export {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
