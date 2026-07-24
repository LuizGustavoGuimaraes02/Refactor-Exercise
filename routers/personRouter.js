const express = require("express");
const personController = require("../controllers/personController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router
    .route("/")
    .get(personController.getAllPeople)
    .post(personController.createPerson);

router
    .route("/:id")
    .get(personController.getPersonById)
    .patch(personController.updatePerson)
    .delete(personController.deletePerson);

module.exports = router;