import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import productRouters from "./routes/product.route.js";
import authRouters from "./routes/auth.route.js"


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = 4000;
app.use("/auth",authRouters)
app.use("/api/products", productRouters);



connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB:", err);
  });
