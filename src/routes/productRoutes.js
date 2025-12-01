// routes/productoRoutes.js
import { Router } from "express";
import { ProductoController } from "../controller/productoController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// Rutas sin autenticación
router.post("/", ProductoController.crearProducto);        // Crear producto
router.get("/", ProductoController.listarProductos);       // Listar productos
router.get("/:id", ProductoController.obtenerProducto);    // Obtener por ID

// Rutas CON autenticación
router.put("/:id", authMiddleware, ProductoController.actualizarProducto);   // Editar
router.delete("/:id", authMiddleware, ProductoController.eliminarProducto);  // Eliminar


export default router;
