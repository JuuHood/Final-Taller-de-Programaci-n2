import dotenv from "dotenv";
import path from "path";

dotenv.config();


const DB_PATH_DEFAULT = path.join(process.cwd(), "src", "database", "database.json");

export const config = {
  PORT: process.env.PORT || 3000,
  API_KEY: process.env.API_KEY || "Elvira_is_ALIVE",
  DB_PATH: process.env.DB_PATH || DB_PATH_DEFAULT,

};

export default config;