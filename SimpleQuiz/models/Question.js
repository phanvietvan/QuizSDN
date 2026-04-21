const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [true, "Question text is required"],  // ← Bắt buộc
        minlength: [5, "Question must be at least 5 characters"]  // ← Tối thiểu 5 ký tự
    },
    options: {
        type: [String],
        required: [true, "Options are required"],
        validate: {
            validator: function(v) {
                return v.length >= 2;  // ← Ít nhất 2 lựa chọn
            },
            message: "Must have at least 2 options"
        }
    },
    keywords: {
        type: [String],
        required: [true, "Keywords are required"]  // ← Bắt buộc
    },
    correctAnswerIndex: {
        type: Number,
        required: [true, "Correct answer index is required"],
        validate: {
            validator: function(v) {
                return v >= 0 && v < this.options.length;  // ← Index phải hợp lệ
            },
            message: "Correct answer index must be valid"
        }
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});

module.exports = mongoose.model("Question", questionSchema);
