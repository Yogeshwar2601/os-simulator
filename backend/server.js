const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");


require("dotenv").config();

const app = express();

app.use(cors({
     origin: true,
  credentials: true
}));
app.options("*", cors());
app.use(express.json());
app.use(" https://os-simulator-dccbwxwoj-yogeshwars-projects-79f9a555.vercel.app/api/auth", authRoutes);
app.get(" https://os-simulator-dccbwxwoj-yogeshwars-projects-79f9a555.vercel.app/api/dashboard", authMiddleware, (req, res) => {
   res.json({
      message: "Welcome to dashboard",
      userId: req.user.id
   });
});

app.get(" https://os-simulator-dccbwxwoj-yogeshwars-projects-79f9a555.vercel.app/", (req, res) => {
  res.send("OS Simulator API Running");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
