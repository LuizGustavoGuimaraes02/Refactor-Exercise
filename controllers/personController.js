const Person = require("../models/PersonModel");

// CREATE
exports.createPerson = async (req, res) => {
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
};

// READ ALL
exports.getAllPeople = async (req, res) => {
  try {
    const filter = {};

    if (req.query.salary) {
      filter.salary = Number(req.query.salary);
    }

    if (req.query.firstName) {
      filter.firstName = req.query.firstName;
    }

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
};

// READ ONE
exports.getPersonById = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);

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
};

// UPDATE
exports.updatePerson = async (req, res) => {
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
};

// DELETE
exports.deletePerson = async (req, res) => {
  try {
    const person = await Person.findByIdAndDelete(req.params.id);

    if (!person) {
      return res.status(404).json({
        status: "error",
        message: "Person not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
};