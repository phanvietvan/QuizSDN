# Simple Quiz API

A simple quiz application API built with Express.js and MongoDB.

## Features

- Create, read, update, and delete quizzes
- Create, read, update, and delete questions  
- Add single or multiple questions to quizzes
- Filter questions by keywords (e.g., "capital")
- Populate quiz data with associated questions

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Make sure MongoDB is running at `mongodb://127.0.0.1:27017`

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

Server runs at: `http://localhost:3000`

## API Endpoints

### Quiz Endpoints

- `GET /quizzes` - Get all quizzes (with populated questions)
- `POST /quizzes` - Create a new quiz
- `DELETE /quizzes/:id` - Delete a quiz
- `GET /quizzes/:quizId/populate` - Get quiz with filtered questions (by keyword "capital")
- `POST /quizzes/:quizId/question` - Add a single question to quiz
- `POST /quizzes/:quizId/questions` - Add multiple questions to quiz

### Question Endpoints

- `GET /questions` - Get all questions
- `POST /questions` - Create a new question
- `DELETE /questions/:id` - Delete a question

## Example Usage

### Create a Quiz
```bash
POST http://localhost:3000/quizzes
Content-Type: application/json

{
  "title": "General Knowledge",
  "description": "Test your general knowledge"
}
```

### Create a Question
```bash
POST http://localhost:3000/questions
Content-Type: application/json

{
  "text": "What is the capital of France?",
  "options": ["London", "Paris", "Berlin", "Madrid"],
  "keywords": ["capital", "geography"],
  "correctAnswerIndex": 1
}
```

### Add Question to Quiz
```bash
POST http://localhost:3000/quizzes/:quizId/question
Content-Type: application/json

{
  "text": "What is the capital of Germany?",
  "options": ["Munich", "Berlin", "Hamburg", "Frankfurt"],
  "keywords": ["capital", "geography"],
  "correctAnswerIndex": 1
}
```

### Add Multiple Questions to Quiz
```bash
POST http://localhost:3000/quizzes/:quizId/questions
Content-Type: application/json

[
  {
    "text": "Question 1",
    "options": ["A", "B", "C", "D"],
    "keywords": ["capital"],
    "correctAnswerIndex": 0
  },
  {
    "text": "Question 2",
    "options": ["A", "B", "C", "D"],
    "keywords": ["capital"],
    "correctAnswerIndex": 1
  }
]
```

## License

ISC
