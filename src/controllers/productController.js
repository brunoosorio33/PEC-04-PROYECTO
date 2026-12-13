
import { randomUUID } from "node:crypto";
import Product from "../models/Product.js";

// Comprobamos qué controlador y modelo está cargando Express.
console.log("========== CONTROLADOR DE PRODUCTOS ==========");
console.log("CONTROLADOR CARGADO:", import.meta.url);

// Comprobamos las validaciones que tiene registradas Mongoose.
console.log("VALIDACIONES DEL MODELO:", {
  id: Product.schema.path("id")?.isRequired,
  _id: Product.schema.path("_id")?.isRequired,
  fecha: Product.schema.path("fecha_creacion.date")?.isRequired,
  usuario: Product.schema.path("usuario_creador_id")?.isRequired,
});

// GET: obtener todos los productos con posibilidad de filtrarlos.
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

      // Comprobamos los filtros de tipo texto.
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

      // Comprobamos los filtros de tipo número.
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

      // Comprobamos los filtros de tipo booleano.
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

// GET: buscar un producto por ID.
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

// POST: crear un producto.
const createProduct = async (req, res, next) => {
  try {
    console.log("========== PRUEBA DE CREACIÓN ==========");
    console.log("Controlador utilizado:", import.meta.url);

    // Generamos un identificador único para el nuevo café.
    const identificador = randomUUID();

    // Preparamos los datos recibidos del formulario.
    const datosProducto = {
      ...req.body,
      _id: identificador,
      id: identificador,
      fecha_creacion: {
        date: new Date(),
      },
    };

    // Comprobamos que los campos se han preparado correctamente.
    console.log("Campos preparados:", Object.keys(datosProducto));
    console.log("Identificador generado:", identificador);
    console.log("Fecha preparada:", datosProducto.fecha_creacion);
    console.log(
      "Usuario creador obligatorio:",
      Product.schema.path("usuario_creador_id")?.isRequired
    );

    // Guardamos el nuevo café en MongoDB.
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

// PUT: actualizar un producto.
const updateProduct = async (req, res, next) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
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

// DELETE: eliminar un producto.
const deleteProduct = async (req, res, next) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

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

// Exportamos las funciones para utilizarlas en las rutas.
export {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
