const express = require('express');
const router = express.Router();
const axios = require('axios');
const https = require('https');

const apiUrl = 'http://localhost:3000';
const axiosInstance = axios.create({
    httpsAgent: new https.Agent({ rejectUnauthorized: false })
});

// GET all quizzes
router.get('/', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/quizzes`);
        res.render('quiz/list.ejs', { quizzes: response.data });
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

// GET form to create new quiz
router.get('/new', (req, res) => {
    res.render('quiz/create.ejs');
});

// POST new quiz
router.post('/', async (req, res) => {
    try {
        await axiosInstance.post(`${apiUrl}/quizzes`, req.body);
        res.redirect('/quizzes');
    } catch (err) {
        const errMsg = err.response && err.response.data && err.response.data.error ? err.response.data.error : err.message;
        res.status(500).send('Error creating quiz: ' + errMsg);
    }
});

// GET edit quiz form
router.get('/:id/edit', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/quizzes/${req.params.id}`);
        res.render('quiz/edit.ejs', { quiz: response.data });
    } catch (err) {
        console.error(err);
        res.status(404).send('Quiz not found');
    }
});

// PUT update quiz
router.put('/:id', async (req, res) => {
    try {
        await axiosInstance.put(`${apiUrl}/quizzes/${req.params.id}`, req.body);
        res.redirect('/quizzes');
    } catch (err) {
        const errMsg = err.response && err.response.data && err.response.data.error ? err.response.data.error : err.message;
        res.status(500).send('Error updating quiz: ' + errMsg);
    }
});

// DELETE quiz
router.delete('/:id', async (req, res) => {
    try {
        await axiosInstance.delete(`${apiUrl}/quizzes/${req.params.id}`);
        res.redirect('/quizzes');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting quiz');
    }
});

// GET quiz details (including questions)
router.get('/:id', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/quizzes/${req.params.id}`);
        res.render('quiz/detail.ejs', { quiz: response.data });
    } catch (err) {
        console.error(err);
        res.status(404).send('Quiz not found');
    }
});

// GET form to add question to quiz
router.get('/:id/add-question', async (req, res) => {
    try {
        // We might want to list existing questions or create a new one
        // For simplicity, let's allow creating a new one directly into the quiz
        res.render('quiz/add_question.ejs', { quizId: req.params.id });
    } catch (err) {
        console.error(err);
        res.status(404).send('Quiz not found');
    }
});

// POST add question to quiz
router.post('/:id/add-question', async (req, res) => {
    try {
        const { text, options, keywords, correctAnswerIndex } = req.body;
        const optionsArray = options.split(',').map(s => s.trim());
        const keywordsArray = keywords.split(',').map(s => s.trim());

        await axiosInstance.post(`${apiUrl}/quizzes/${req.params.id}/question`, {
            text,
            options: optionsArray,
            keywords: keywordsArray,
            correctAnswerIndex: parseInt(correctAnswerIndex)
        });
        res.redirect(`/quizzes/${req.params.id}`);
    } catch (err) {
        const errMsg = err.response && err.response.data && err.response.data.error ? err.response.data.error : err.message;
        res.status(500).send('Error adding question to quiz: ' + errMsg);
    }
});

module.exports = router;
