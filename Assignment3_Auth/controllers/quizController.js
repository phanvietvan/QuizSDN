const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

// GET /quizzes (populate)
exports.getAllQuizzes = async (req, res) => {
    const quizzes = await Quiz.find().populate("questions");
    res.json(quizzes);
};

// GET /quizzes/:id
exports.getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id).populate("questions");
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }
        res.json(quiz);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// POST /quizzes
exports.createQuiz = async (req, res) => {
    try {
        const quiz = new Quiz(req.body);
        await quiz.save();
        res.json(quiz);
    } catch (error) {
        res.status(400).json({ 
            error: error.message  // ← Trả về lỗi validation
        });
    }
};

// PUT /quizzes/:id (cập nhật quiz)
exports.updateQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }
        
        Object.assign(quiz, req.body);
        await quiz.save();
        res.json(quiz);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE /quizzes/:id (xóa quiz + tất cả questions)
exports.deleteQuiz = async (req, res) => {
    const quizId = req.params.id;
    
    // Lấy quiz để tìm được tất cả questions của nó
    const quiz = await Quiz.findById(quizId);
    
    if (!quiz) {
        return res.json({ message: "Quiz not found" });
    }
    
    // Xóa tất cả questions của quiz này
    await Question.deleteMany({ _id: { $in: quiz.questions } });
    
    // Xóa quiz
    await Quiz.findByIdAndDelete(quizId);
    
    res.json({ 
        message: `Deleted Quiz and ${quiz.questions.length} associated questions` 
    });
};

// GET /quizzes/:quizId/populate (lọc keyword capital)
exports.getQuizByKeyword = async (req, res) => {
    const quiz = await Quiz.findById(req.params.quizId).populate({
        path: "questions",
        match: { keywords: "capital" }
    });
    res.json(quiz);
};

// POST /quizzes/:quizId/question (thêm 1 câu)
exports.addQuestionToQuiz = async (req, res) => {
    try {
        const question = new Question(req.body);
        await question.save();

        const quiz = await Quiz.findById(req.params.quizId);
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }

        quiz.questions.push(question._id);
        await quiz.save();
        res.json(quiz);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// POST /quizzes/:quizId/questions (thêm nhiều câu)
exports.addQuestionsToQuiz = async (req, res) => {
    try {
        if (!Array.isArray(req.body)) {
            return res.status(400).json({ error: "Body must be an array" });
        }

        const questions = await Question.insertMany(req.body);

        const quiz = await Quiz.findById(req.params.quizId);
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }

        questions.forEach(q => quiz.questions.push(q._id));
        await quiz.save();
        res.json(quiz);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
