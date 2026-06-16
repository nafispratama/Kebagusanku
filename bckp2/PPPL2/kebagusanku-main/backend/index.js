import express from "express";
import cors from "cors";
import publicRoutes from "./routes/publicRoutes.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/* =========================================================
   ROUTES
========================================================= */
app.use("/api/public/layanan", publicRoutes);

/* =========================================================
   COMPATIBILITY (biar frontend lama tidak error)
========================================================= */
app.use("/api/documents", publicRoutes);

app.get("/", (req, res) => {
  res.send("Express backend is run!");
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
