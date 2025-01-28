import express from "express";
import processData from "../Controllers/LogicCtrl.js";  // Import sorting logic

const router = express.Router();

// POST Route for Sorting 
router.post("/sort", (req, res) => {
    const { inputData } = req.body;

    if (!inputData || !Array.isArray(inputData)) {
        return res.status(400).json({ error: "Invalid Input Format" });
    }

    const result = processData(inputData);
    res.json({ result });
});

export default router;
