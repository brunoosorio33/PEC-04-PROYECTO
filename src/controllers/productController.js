
import { randomUUID } from "node:crypto";
import Product from "../models/Product.js";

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

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Producto no encontrado",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const identificador = randomUUID();

    const datosProducto = {
      ...req.body,
      _id: identificador,
      id: identificador,
      fecha_creacion: {
        date: new Date(),
      },
    };

    const newProduct = await Product.create(datosProducto);

    return res.status(201).json({
      success: true,
      message: "Producto creado correctamente",
      data: newProduct,
    });
  } catch (error) {
    return next(error);
  }
};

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

    return res.status(200).json({
      success: true,
      message: "Producto actualizado correctamente",
      data: updatedProduct,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Producto no encontrado",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Producto eliminado correctamente",
      data: deletedProduct,
    });
  } catch (error) {
    return next(error);
  }
};

export {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
