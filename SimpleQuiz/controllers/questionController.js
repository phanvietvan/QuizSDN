const Question = require("../models/Question");

// GET /questions
exports.getAllQuestions = async (req, res) => {
    const data = await Question.find();
    res.json(data);
};

// GET /questions/:id
exports.getQuestionById = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) {
            return res.status(404).json({ error: "Question not found" });
        }
        res.json(question);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// POST /questions
exports.createQuestion = async (req, res) => {
    try {
        if (req.user) {
            req.body.author = req.user._id;
        }
        const question = new Question(req.body);
        await question.save();
        res.json(question);
    } catch (error) {
        res.status(400).json({ 
            error: error.message  // ← Trả về lỗi validation
        });
    }
};

// PUT /questions/:id (cập nhật question)
exports.updateQuestion = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) {
            return res.status(404).json({ error: "Question not found" });
        }
        
        // Cập nhật các trường
        Object.assign(question, req.body);
        
        await question.save();
        res.json(question);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE /questions/:id
exports.deleteQuestion = async (req, res) => {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Question" });
};
