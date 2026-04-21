const express = require("express");
const router = express.Router();
const authenticate = require('../authenticate');
const controller = require("../controllers/quizController");

router.get("/quizzes", controller.getAllQuizzes);
router.get("/quizzes/:id", controller.getQuizById);
router.post("/quizzes", authenticate.verifyUser, authenticate.verifyAdmin, controller.createQuiz);
router.put("/quizzes/:id", authenticate.verifyUser, authenticate.verifyAdmin, controller.updateQuiz);
router.delete("/quizzes/:id", authenticate.verifyUser, authenticate.verifyAdmin, controller.deleteQuiz);

router.get("/quizzes/:quizId/populate", controller.getQuizByKeyword);

router.post("/quizzes/:quizId/question", authenticate.verifyUser, authenticate.verifyAdmin, controller.addQuestionToQuiz);
router.post("/quizzes/:quizId/questions", authenticate.verifyUser, authenticate.verifyAdmin, controller.addQuestionsToQuiz);

module.exports = router;
