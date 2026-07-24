const Person = require("../models/PersonModel");
const asyncHandler = require("../middleware/asyncHandler");

// CREATE
exports.createPerson = asyncHandler(async (req, res) => {
  const person = await Person.create(req.body);

  res.status(201).json({
    status: "success",
    data: person,
  });
});

// READ ALL
exports.getAllPeople = asyncHandler(async (req, res) => {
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
});

// READ ONE
exports.getPersonById = asyncHandler(async (req, res) => {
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
});

// UPDATE
exports.updatePerson = asyncHandler(async (req, res) => {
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
});

// DELETE
exports.deletePerson = asyncHandler(async (req, res) => {
  const person = await Person.findByIdAndDelete(req.params.id);

  if (!person) {
    return res.status(404).json({
      status: "error",
      message: "Person not found",
    });
  }

  res.status(204).send();
});






