import dotenv from "dotenv";
dotenv.config(); 

import app from "./app";
import mongoose from "mongoose";
const PORT = process.env.PORT || 5000;
const DB = process.env.DB_CONFIG
mongoose
  .connect(`${DB}`)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  })
  .catch(err => console.error(err));
