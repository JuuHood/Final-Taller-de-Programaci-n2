/ models/producto.js

export class Producto {
  constructor({ id, producto, stockAmount, fechaIngreso }) {
    this.id = id; //INT
    this.producto = producto; // string
    this.stockAmount = stockAmount; // integer >= 0
    this.fechaIngreso = fechaIngreso; // string YYYY-MM-DD
  }
}
