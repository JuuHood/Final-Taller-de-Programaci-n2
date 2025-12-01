// repository/productoRepository.js
import { JsonHandler } from "../utils/JsonHandler.js";

export const ProductoRepository = {
  // Obtener todos
  getAll: async () => {
    const db = await JsonHandler.read();
    return db.productos || [];
  },

  // Obtener por ID (UUID string)
  getById: async (id) => {
    const db = await JsonHandler.read();
    return db.productos.find((p) => p.id === id) || null;
  },

  // Crear producto (ID ya viene generado por el Service)
  create: async (productoData) => {
    const db = await JsonHandler.read();
    db.productos.push(productoData);
    await JsonHandler.write(db); // Guardamos { productos: [...] }
    return productoData;
  },

  // sirve para editar cualquier campo
  update: async (id, partialData) => {
    const db = await JsonHandler.read();

    const index = db.productos.findIndex((p) => p.id === id);
    if (index === -1) return null;

    db.productos[index] = { ...db.productos[index], ...partialData };

    await JsonHandler.write(db);

    return db.productos[index];
  },

  // Eliminar
  delete: async (id) => {
    const db = await JsonHandler.read();

    const index = db.productos.findIndex((p) => p.id === id);
    if (index === -1) return false;

    db.productos.splice(index, 1);

    await JsonHandler.write(db);

    return true;
  }
};
