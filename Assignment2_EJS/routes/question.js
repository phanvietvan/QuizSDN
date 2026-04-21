const express = require('express');
const router = express.Router();
const axios = require('axios');
const apiUrl = 'http://localhost:3000';

const axiosInstance = axios.create();

// GET all questions
router.get('/', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/questions`);
        res.render('questions/list.ejs', { questions: response.data, layout: false });
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

// GET create form
router.get('/create', (req, res) => {
    res.render('questions/create.ejs', { layout: false });
});

// GET edit form
router.get('/edit/:id', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/questions/${req.params.id}`);
        res.render('questions/edit.ejs', { question: response.data, layout: false });
    } catch (err) {
        res.status(404).send('Question not found');
    }
});

// POST new question
router.post('/', async (req, res) => {
    try {
        // Chuyển chuỗi thành mảng
        if (typeof req.body.options === 'string') {
            req.body.options = req.body.options.split(',').map(opt => opt.trim());
        }
        if (typeof req.body.keywords === 'string') {
            req.body.keywords = req.body.keywords.split(',').map(k => k.trim());
        }
        // Ép kiểu sang số
        req.body.correctAnswerIndex = parseInt(req.body.correctAnswerIndex);

        await axiosInstance.post(`${apiUrl}/questions`, req.body);
        res.redirect('/questions');
    } catch (err) {
        console.error("Create Error:", err.response?.data || err.message);
        res.status(500).send('Error creating question');
    }
});

// PUT update question
router.put('/:id', async (req, res) => {
    try {
        // Chuyển chuỗi "A, B, C" thành mảng ["A", "B", "C"]
        if (typeof req.body.options === 'string') {
            req.body.options = req.body.options.split(',').map(opt => opt.trim());
        }
        if (typeof req.body.keywords === 'string') {
            req.body.keywords = req.body.keywords.split(',').map(k => k.trim());
        }
        
        // Cần chuyển đổi Index sang kiểu số (Number)
        req.body.correctAnswerIndex = parseInt(req.body.correctAnswerIndex);

        await axiosInstance.put(`${apiUrl}/questions/${req.params.id}`, req.body);
        res.redirect('/questions');
    } catch (err) {
        console.error("API Error:", err.response?.data || err.message);
        res.status(500).send('Error updating question: ' + (err.response?.data?.message || err.message));
    }
});

// GET delete question (to support the link button)
router.get('/delete/:id', async (req, res) => {
    try {
        await axiosInstance.delete(`${apiUrl}/questions/${req.params.id}`);
        res.redirect('/questions');
    } catch (err) {
        res.status(500).send('Error deleting question');
    }
});

module.exports = router;
