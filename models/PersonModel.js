const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  familyName: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  salary: {
    type: Number,
    required: true,
  },
});

const Person = mongoose.model("Person", personSchema);

module.exports = Person;