// src/services/producto.service.js
import { randomUUID } from "crypto";
import { ProductoRepository } from "../repository/productoRepositoryJson.js";

export const ProductoService = {
  // Crear producto (POST /api/v1/productos)
  crearProducto: async ({ producto, stockAmount, fechaIngreso }) => {
    // Validaciones
    if (!producto || producto.trim() === "") {
      const err = new Error("El producto es obligatorio");
      err.statusCode = 400;
      throw err;
    }

    if (
      stockAmount == null ||
      !Number.isInteger(stockAmount) ||
      stockAmount < 0
    ) {
      const err = new Error("El stock es inválido");
      err.statusCode = 400;
      throw err;
    }

    // Fecha en formato ISO 8601 (YYYY-MM-DD)
    const fechaISO =
      fechaIngreso && !isNaN(new Date(fechaIngreso).getTime())
        ? new Date(fechaIngreso).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0];

    // el Service genera el UUID
    const nuevoProducto = {
      id: randomUUID(),
      producto,
      stockAmount,
      fechaIngreso: fechaISO,
    };

    const creado = await ProductoRepository.create(nuevoProducto);
    return creado;
  },

  // Listar todos (GET /api/v1/productos)
  listarProductos: async () => {
    return await ProductoRepository.getAll();
  },

  // Obtener por ID (GET /api/v1/productos/:id)
  obtenerProducto: async (id) => {
    const producto = await ProductoRepository.getById(id);
    if (!producto) {
      const err = new Error("Producto no encontrado");
      err.statusCode = 404;
      throw err;
    }
    return producto;
  },

  // Actualizar producto (PUT /api/v1/productos/:id)  con auth
  actualizarProducto: async (id, data) => {
    const existente = await ProductoRepository.getById(id);
    if (!existente) {
      const err = new Error("Producto no encontrado");
      err.statusCode = 404;
      throw err;
    }

    const updates = {};

    // nombre de producto
    if (data.producto !== undefined) {
      if (!data.producto || data.producto.trim() === "") {
        const err = new Error("El producto es obligatorio");
        err.statusCode = 400;
        throw err;
      }
      updates.producto = data.producto;
    }

    // manejo de stock:
    //   - stockAmount directo (entero >= 0)
    //   - incrementoStock (entero >= 1)
    let stockBase =
      data.stockAmount != null
        ? data.stockAmount
        : existente.stockAmount;

    if (data.stockAmount != null) {
      if (
        !Number.isInteger(data.stockAmount) ||
        data.stockAmount < 0
      ) {
        const err = new Error("El stock es inválido");
        err.statusCode = 400;
        throw err;
      }
      updates.stockAmount = data.stockAmount;
    }

    if (data.incrementoStock != null) {
      if (
        !Number.isInteger(data.incrementoStock) ||
        data.incrementoStock < 1
      ) {
        const err = new Error("El incremento mínimo es 1");
        err.statusCode = 400;
        throw err;
      }

      const nuevoStock = stockBase + data.incrementoStock;
      if (!Number.isInteger(nuevoStock) || nuevoStock < 0) {
        const err = new Error("El stock resultante es inválido");
        err.statusCode = 400;
        throw err;
      }
      updates.stockAmount = nuevoStock;
    }

    // fechaIngreso opcional (si se envía, la normalizamos a YYYY-MM-DD)
    if (data.fechaIngreso !== undefined) {
      const date = new Date(data.fechaIngreso);
      if (isNaN(date.getTime())) {
        const err = new Error("La fecha de ingreso es inválida");
        err.statusCode = 400;
        throw err;
      }
      updates.fechaIngreso = date.toISOString().split("T")[0];
    }

    // Si no vino ningún campo para actualizar:
    if (Object.keys(updates).length === 0) {
      
      const err = new Error("No se enviaron campos para actualizar");
      err.statusCode = 400;
      throw err;
    }

    const actualizado = await ProductoRepository.update(id, updates);
    return actualizado;
  },

  // Eliminar producto (DELETE /api/v1/productos/:id) → protegido con auth
  eliminarProducto: async (id) => {
    const eliminado = await ProductoRepository.delete(id);
    return eliminado; 
  },

  
  incrementarStock: async (id, cantidad) => {
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      const err = new Error("El incremento mínimo es 1");
      err.statusCode = 400;
      throw err;
    }

    const existente = await ProductoRepository.getById(id);
    if (!existente) {
      const err = new Error("Producto no encontrado");
      err.statusCode = 404;
      throw err;
    }

    const nuevoStock = existente.stockAmount + cantidad;
    if (!Number.isInteger(nuevoStock) || nuevoStock < 0) {
      const err = new Error("El stock resultante es inválido");
      err.statusCode = 400;
      throw err;
    }

    const actualizado = await ProductoRepository.update(id, {
      stockAmount: nuevoStock,
    });

    return actualizado;
  },
};
