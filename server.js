const express = require("express");
const cors = require("cors");

const uploadRoutes = require("./routes/upload");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", uploadRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("GrowEasy Backend is Running 🚀");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});