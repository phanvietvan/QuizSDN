const express = require("express");
const router = express.Router();
const authenticate = require('../authenticate');
const controller = require("../controllers/questionController");

router.get("/questions", controller.getAllQuestions);
router.get("/questions/:id", controller.getQuestionById);
router.post("/questions", authenticate.verifyUser, controller.createQuestion);
router.put("/questions/:id", authenticate.verifyUser, authenticate.verifyAuthor, controller.updateQuestion);
router.delete("/questions/:id", authenticate.verifyUser, authenticate.verifyAuthor, controller.deleteQuestion);

module.exports = router;
