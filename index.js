import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/db.js";
import { setupSwagger } from "./docs/swagger.js";
import appRoutes from "./routes/routes.js";

const PORT = 7070;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/", appRoutes);
app.use("/images", express.static("uploads"));

app.listen(PORT, async () => {
  await connectDatabase();
  setupSwagger(app);
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
