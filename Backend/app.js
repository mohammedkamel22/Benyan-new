require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;
const connectDB = require("./config/db");

app.use(express.json());
app.use(cors());

// Simple Logger // وظيفته انها تجيب بيانات تفصيليه للسيستم بتاعي عشان اعرف ايه اللي بيحصل في السيستم بتاعي من خلال الكونسول و ملف ال logs
// simple logger will be changed to Morgan Logger // وظيفته انها تجيب بيانات تفصيليه للسيستم بتاعي عشان اعرف ايه اللي بيحصل في السيستم بتاعي من خلال الكونسول و ملف ال logs
if (process.env.NODE_ENV === "dev") {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
  });
}

app.get("/test", (req, res) => {
  res.json({ msg: "Test Route!" });
});


connectDB();




app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});