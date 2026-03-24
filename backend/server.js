require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const courseRoutes = require("./routes/courseRoutes");
const cors = require("cors");
const app = express();

const PORT = process.env.PORT | 3000;

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/course", courseRoutes);

app.listen(PORT, () => {
    console.log("Server listening on the port 3000");
})