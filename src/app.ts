import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/route/auth.route";
import userRoutes from "./modules/user/route/route";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("API running 🚀");
});
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);


export default app;
