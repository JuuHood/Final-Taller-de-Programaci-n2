// utils/JsonHandler.js
import { promises as fs } from "fs";
import { config } from "../config/index.js";

const DB_PATH = config.DB_PATH;

const INITIAL_DB = {
  productos: []
};

export const JsonHandler = {

  read: async () => {
    try {
      const data = await fs.readFile(DB_PATH, "utf-8");
      return JSON.parse(data);
    } catch (err) {
      if (err.code === "ENOENT") {
       
        await fs.writeFile(DB_PATH, JSON.stringify(INITIAL_DB, null, 2));
        return INITIAL_DB;
      }
      throw err;
    }
  },


  write: async (db) => {
    await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
    return db;
  }
};
