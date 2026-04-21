import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import passport from "passport";

import sessionsRouter from "./routes/sessions.js";
import { initializePassport } from "./config/passport.js";

const app = express();

// middlewares
app.use(express.json());
app.use(cookieParser());

// passport
initializePassport();
app.use(passport.initialize());

// rutas
app.use("/api/sessions", sessionsRouter);

// DB
mongoose.connect("mongodb://localhost:27017/ecommerce")
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

// server
app.listen(3000, () => console.log("Server running on 3000"));