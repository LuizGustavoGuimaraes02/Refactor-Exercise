const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const personRouter = require("./routers/personRouter");
const authRouter = require("./routers/authRouter");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();

const app = express();
const port = 4000;

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.error("MongoDB failed to connect:", error.message);
  });

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/people", personRouter);


app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server hosting at http://localhost:${port}`);
});