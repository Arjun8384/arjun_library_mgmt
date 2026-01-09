import express from "express";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";  
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

// DB connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Auth routes
app.use("/api/auth", authRoutes);

// Book routes
app.use("/api/books", bookRoutes);

// member routes
app.use("/api/members", memberRoutes);

// Transaction routes
app.use("/api/transactions", transactionRoutes);
app.use(errorMiddleware);


export default app;
