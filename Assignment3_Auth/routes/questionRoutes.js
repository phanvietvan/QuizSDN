const express = require("express");
const router = express.Router();
const controller = require("../controllers/questionController");

router.get("/questions", controller.getAllQuestions);
router.get("/questions/:id", controller.getQuestionById);
router.post("/questions", controller.createQuestion);
router.put("/questions/:id", controller.updateQuestion);
router.delete("/questions/:id", controller.deleteQuestion);

module.exports = router;
