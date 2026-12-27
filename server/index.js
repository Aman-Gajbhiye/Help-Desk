import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';   
import authRoutes from './routes/auth.js';
import auth from "./middleware/auth.js";
import ticketRoutes from "./routes/tickets.js";
import path from "path";
const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);  
app.get("/api/health", (req,res) => res.json({message: "ok"}));
app.get("/api/me", auth, (req, res) => res.json(req.user))
app.use(express.static(path.join(import.meta.dirname, "../client/dist")));;

try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
} catch (err) {
    console.log(err.message);
}