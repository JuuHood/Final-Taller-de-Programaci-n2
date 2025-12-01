// controllers/producto.controller.js
import { ProductoService } from "../services/productoService.js";

export const ProductoController = {
  // POST /api/v1/productos  (sin auth)
  crearProducto: async (req, res) => {
    try {
      const producto = await ProductoService.crearProducto(req.body);
      return res.status(201).json(producto);
    } catch (error) {
      const status = error.statusCode || 400;
      return res.status(status).json({
        statusCode: status,
        error: error.message || "Error en la creación del producto",
      });
    }
  },

  // GET /api/v1/productos  (sin auth)
  listarProductos: async (req, res) => {
    try {
      const productos = await ProductoService.listarProductos();
      return res.status(200).json(productos);
    } catch (error) {
      return res.status(500).json({
        statusCode: 500,
        error: error.message || "Error al obtener productos",
      });
    }
  },

  // GET /api/v1/productos/:id  (sin auth)
  obtenerProducto: async (req, res) => {
    try {
      const { id } = req.params;
      const producto = await ProductoService.obtenerProducto(id);

      if (!producto) {
        return res.status(404).json({
          statusCode: 404,
          error: "Producto no encontrado",
        });
      }

      return res.status(200).json(producto);
    } catch (error) {
      
      return res.status(500).json({
        statusCode: 500,
        error: error.message || "Error al obtener producto",
      });
    }
  },

  // PUT /api/v1/productos/:id  (con authMiddleware)

  actualizarProducto: async (req, res) => {
    try {
      const { id } = req.params;
      const datos = req.body;

      const productoActualizado = await ProductoService.actualizarProducto(
        id,
        datos
      );

      if (!productoActualizado) {
        return res.status(404).json({
          statusCode: 404,
          error: "Producto no encontrado",
        });
      }

      return res.status(200).json(productoActualizado);
    } catch (error) {
      const status = error.statusCode || 400;
      return res.status(status).json({
        statusCode: status,
        error: error.message || "Error al actualizar producto",
      });
    }
  },

  // DELETE /api/v1/productos/:id  (CON authMiddleware)
  eliminarProducto: async (req, res) => {
    try {
      const { id } = req.params;
      const eliminado = await ProductoService.eliminarProducto(id);

      if (!eliminado) {
        return res.status(404).json({
          statusCode: 404,
          error: "Producto no encontrado",
        });
      }

      return res.status(200).json({ message: "Producto eliminado correctamente" });
    } catch (error) {
      return res.status(500).json({
        statusCode: 500,
        error: error.message || "Error al eliminar producto",
      });
    }
  },

  
  };  
