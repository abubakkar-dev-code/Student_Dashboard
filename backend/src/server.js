import app from "./app.js";
import { connectDb } from "./config/db.js";
import env from "./config/env.js";

const port = env.port ?? 5000;
const startServer = async () => {
  await connectDb();
  app.listen(port, () => {
    console.log(`server running on the port ${port}`);
  });
};
startServer();
