const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Person = require("./PersonModel");

dotenv.config();

const app = express();

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.error("MongoDB failed to connect:", error.message);
  });

app.post("/api/v1/people", async (req, res) => {
  try {
    const person = await Person.create(req.body);

    res.status(201).json({
      status: "success",
      data: person,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
});

const port = 4000;

app.get("/api/v1/people", async (req, res) => {
  try {
    const filter = {};

    if (req.query.salary) {
      filter.salary = Number(req.query.salary);
    }

    if (req.query.firstName) {
      filter.firstName = req.query.firstName;
    }

    console.log("Query recebida:", req.query);
    console.log("Filtro criado:", filter);

    const people = await Person.find(filter);

    res.status(200).json({
      status: "success",
      results: people.length,
      data: people,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
});

app.patch("/api/v1/people/:id", async (req, res) => {
  try {
    const person = await Person.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!person) {
      return res.status(404).json({
        status: "error",
        message: "Person not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: person,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
});



app.listen(port, () => {
  console.log(`Server hosting at http://localhost:${port}`);
});