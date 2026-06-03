import express from "express"
import { config } from "dotenv"

// Import routes
import authRoutes from "./routes/authRoutes.js"
import postRoutes from "./routes/postRoutes.js"

config();

const app = express();

app.use(express.json());

// API Routes
app.use("/auth", authRoutes);
app.use("/posts", postRoutes);


const PORT = 8080;
const server = app.listen(PORT, () => {
    if (process.env.NODE_ENV === "development") {
        console.log(`Server running on PORT ${PORT}`);
    }
});










