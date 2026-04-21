const express = require('express');
const router = express.Router();
const axios = require('axios');
const https = require('https');

const apiUrl = 'http://localhost:3000'; // Using the HTTP port from server.js
const axiosInstance = axios.create({
    httpsAgent: new https.Agent({ rejectUnauthorized: false })
});

// GET all questions
router.get('/', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/questions`);
        res.render('question/list.ejs', { questions: response.data });
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

// GET form to create new question
router.get('/new', (req, res) => {
    res.render('question/create.ejs');
});

// POST new question
router.post('/', async (req, res) => {
    try {
        const { text, options, keywords, correctAnswerIndex } = req.body;
        // Options and keywords might come as strings from form, convert to arrays
        const optionsArray = options.split(',').map(s => s.trim());
        const keywordsArray = keywords.split(',').map(s => s.trim());
        
        await axiosInstance.post(`${apiUrl}/questions`, {
            text,
            options: optionsArray,
            keywords: keywordsArray,
            correctAnswerIndex: parseInt(correctAnswerIndex)
        });
        res.redirect('/questions');
    } catch (err) {
        if (err.response && err.response.data && err.response.data.error) {
            res.status(400).send(`Error creating question: ${err.response.data.error}`);
        } else {
            console.error(err.message);
            res.status(500).send('Error creating question: ' + err.message);
        }
    }
});

// GET edit question form
router.get('/:id/edit', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/questions/${req.params.id}`);
        res.render('question/edit.ejs', { question: response.data });
    } catch (err) {
        console.error(err);
        res.status(404).send('Question not found');
    }
});

// PUT update question
router.put('/:id', async (req, res) => {
    try {
        const { text, options, keywords, correctAnswerIndex } = req.body;
        const optionsArray = Array.isArray(options) ? options : options.split(',').map(s => s.trim());
        const keywordsArray = Array.isArray(keywords) ? keywords : keywords.split(',').map(s => s.trim());

        await axiosInstance.put(`${apiUrl}/questions/${req.params.id}`, {
            text,
            options: optionsArray,
            keywords: keywordsArray,
            correctAnswerIndex: parseInt(correctAnswerIndex)
        });
        res.redirect('/questions');
    } catch (err) {
        const errMsg = err.response && err.response.data && err.response.data.error ? err.response.data.error : err.message;
        res.status(500).send('Error updating question: ' + errMsg);
    }
});

// DELETE question
router.delete('/:id', async (req, res) => {
    try {
        await axiosInstance.delete(`${apiUrl}/questions/${req.params.id}`);
        res.redirect('/questions');
    } catch (err) {
        const errMsg = err.response && err.response.data && err.response.data.error ? err.response.data.error : err.message;
        res.status(500).send('Error deleting question: ' + errMsg);
    }
});

// GET question details
router.get('/:id', async (req, res) => {
    try {
        const response = await axiosInstance.get(`${apiUrl}/questions/${req.params.id}`);
        res.render('question/detail.ejs', { question: response.data });
    } catch (err) {
        console.error(err);
        res.status(404).send('Question not found');
    }
});

module.exports = router;
