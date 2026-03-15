require("dotenv").config();

const express = require("express");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

app.use(express.json());

app.use("/api", reportRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});