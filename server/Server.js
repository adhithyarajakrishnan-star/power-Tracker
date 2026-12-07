import express from "express";
import cors from "cors";
import billRoutes from "./Routes/billRoutes.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("PowerTrack server is running");
});

app.use("/api/bills", billRoutes);

app.listen(PORT, () => {
    console.log(`PowerTrack server running on port ${PORT}`);
});
