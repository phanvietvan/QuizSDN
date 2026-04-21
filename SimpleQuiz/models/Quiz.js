const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Quiz title is required"],  // ← Bắt buộc
        minlength: [3, "Title must be at least 3 characters"],  // ← Tối thiểu 3 ký tự
        unique: true  // ← Không được trùng tên
    },
    description: {
        type: String,
        maxlength: [500, "Description cannot exceed 500 characters"]  // ← Tối đa 500 ký tự
    },
    questions: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question"
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now  // ← Tự động ghi nhận thời gian tạo
    }
});

module.exports = mongoose.model("Quiz", quizSchema);
