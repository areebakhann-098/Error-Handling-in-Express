import express from "express";
import mongoose from "mongoose";
import authRoutes from "./src/routes/auth.routes.js";
import errorHandler  from "./src/middleware/errorHandler.js";
import dotenv from "dotenv";
dotenv.config();


const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGOURL)
.then(()=>console.log("DB Connected"))
.catch(err => console.log(err));
    app.use("/api", authRoutes);
    app.use(errorHandler);

    app.listen(5000, ()=> console.log("server running on port 5000"));
