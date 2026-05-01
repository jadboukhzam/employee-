import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import empRoutes from "./routes/emproutes.js";
import cors from "cors";
import dns from "node:dns/promises"
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use("/api/employees", empRoutes);

if (process.env.MONGO_URL) {
    mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
            console.error("Failed to connect to MongoDB", err);
    });
}

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});