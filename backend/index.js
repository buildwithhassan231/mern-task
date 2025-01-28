import express from "express";
import cors from "cors";
import sortRoutes from "./Routes/LogicRoute.js";  // Import Routes

const app = express();
app.use(express.json());
app.use(cors());

// Use Routes
app.use("/api", sortRoutes);  // Now API will be available at `/api/sort`

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
