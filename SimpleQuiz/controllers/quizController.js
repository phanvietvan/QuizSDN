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
        if (req.user) {
            req.body.author = req.user._id;
        }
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

// POST /quizzes/:quizId/questions (thêm nhiều câu - hỗ trợ cả tạo mới và gán câu cũ)
exports.addQuestionsToQuiz = async (req, res) => {
    try {
        const quizId = req.params.quizId;
        const quiz = await Quiz.findById(quizId);
        
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }

        // Trường hợp 1: Nhận vào { questionIds: [...] } -> Link câu hỏi cũ
        if (req.body.questionIds && Array.isArray(req.body.questionIds)) {
            req.body.questionIds.forEach(id => {
                if (!quiz.questions.includes(id)) {
                    quiz.questions.push(id);
                }
            });
            await quiz.save();
            return res.json(quiz);
        }

        // Trường hợp 2: Nhận vào mảng các Question Objects -> Tạo mới và gán
        if (Array.isArray(req.body)) {
            const questions = await Question.insertMany(req.body);
            questions.forEach(q => quiz.questions.push(q._id));
            await quiz.save();
            return res.json(quiz);
        }

        res.status(400).json({ error: "Invalid data format. Expected an array of questions or { questionIds: [...] }" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
