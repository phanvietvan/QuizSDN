const express = require("express");
const router = express.Router();
const controller = require("../controllers/quizController");

router.get("/quizzes", controller.getAllQuizzes);
router.get("/quizzes/:id", controller.getQuizById);
router.post("/quizzes", controller.createQuiz);
router.put("/quizzes/:id", controller.updateQuiz);
router.delete("/quizzes/:id", controller.deleteQuiz);

router.get("/quizzes/:quizId/populate", controller.getQuizByKeyword);

router.post("/quizzes/:quizId/question", controller.addQuestionToQuiz);
router.post("/quizzes/:quizId/questions", controller.addQuestionsToQuiz);

module.exports = router;
