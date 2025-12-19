import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import  bookRoutes from "./routes/bookRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Mongodb connected");
    } catch (error) {
        console.error("Mongodb connection failed", error.message);
    }
};

connectDB();

app.get("/", (req, res) => {
    res.send("Hello World");
});


app.use("/api/books", bookRoutes);







const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server started on port ${PORT}`);
});
