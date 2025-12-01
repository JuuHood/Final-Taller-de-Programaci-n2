// middlewares/authMiddleware.js
import { config } from "../config/index.js";

export function authMiddleware(req, res, next) {
  const apiKey = req.header("x-api-key");

  if (!apiKey || apiKey !== config.API_KEY) {
    return res.status(401).json({
      statusCode: 401,
      error: "No autorizado: x-api-key inválida o ausente",
    });
  }

  next();
}
