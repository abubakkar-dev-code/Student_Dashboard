import dotenv from "dotenv";
dotenv.config();

const requiredVariables = ["PORT", "MONGO_DB_URL","FRONTEND_URL"];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing requiredvariable ${variable}`);
  }
}

const env = {
  port: process.env.PORT,
  mongo_db_url: process.env.MONGO_DB_URL,
  frontend_url: process.env.FRONTEND_URL,
};
export default env;
