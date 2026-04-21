const express = require('express');
const router = express.Router();
const axios = require('axios');
// Dùng HTTP cho localhost:3000, có thể đổi sang HTTPS if needed như đề bài ví dụ
const apiUrl = 'http://localhost:3000';

const axiosInstance = axios.create();

// GET all quizzes
router.get('/', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/quizzes`);
        res.render('quiz/list.ejs', { quizzes: response.data, layout: false });
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

// GET create form
router.get('/create', (req, res) => {
    res.render('quiz/create.ejs', { layout: false });
});

// GET edit form
router.get('/edit/:id', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/quizzes/${req.params.id}`);
        res.render('quiz/edit.ejs', { quiz: response.data, layout: false });
    } catch (err) {
        res.status(404).send('Quiz not found');
    }
});

// GET manage questions for a quiz
router.get('/:id/manage-questions', async (req, res) => {
    try {
        const quizRes = await axiosInstance.get(`${apiUrl}/quizzes/${req.params.id}`);
        const questionsRes = await axiosInstance.get(`${apiUrl}/questions`);
        
        res.render('quiz/manage-questions.ejs', { 
            quiz: quizRes.data, 
            allQuestions: questionsRes.data,
            layout: false 
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error loading management page');
    }
});

// POST selected questions to quiz
router.post('/:id/add-questions', async (req, res) => {
    try {
        const { questionIds } = req.body; // Array of IDs
        await axiosInstance.post(`${apiUrl}/quizzes/${req.params.id}/questions`, {
            questionIds: Array.isArray(questionIds) ? questionIds : [questionIds]
        });
        res.redirect('/quizzes');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error adding questions to quiz');
    }
});

// POST new quiz
router.post('/', async (req, res) => {
    try {
        await axiosInstance.post(`${apiUrl}/quizzes`, req.body);
        res.redirect('/quizzes');
    } catch (err) {
        res.status(500).send('Error creating quiz');
    }
});

// PUT update quiz
router.put('/:id', async (req, res) => {
    try {
        await axiosInstance.put(`${apiUrl}/quizzes/${req.params.id}`, req.body);
        res.redirect('/quizzes');
    } catch (err) {
        res.status(500).send('Error updating quiz');
    }
});

// DELETE quiz
router.delete('/:id', async (req, res) => {
    try {
        await axiosInstance.delete(`${apiUrl}/quizzes/${req.params.id}`);
        res.redirect('/quizzes');
    } catch (err) {
        res.status(500).send('Error deleting quiz');
    }
});

module.exports = router;
