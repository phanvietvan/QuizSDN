const express = require('express');
const router = express.Router();
const User = require('../models/User');
const passport = require('passport');
const authenticate = require('../authenticate');

// GET /users (Admin Only)
router.get('/', authenticate.verifyUser, authenticate.verifyAdmin, async (req, res, next) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (err) {
        next(err);
    }
});

// POST /signup
router.post('/signup', async (req, res, next) => {
    try {
        const newUser = new User({username: req.body.username});
        if (req.body.admin) {
            newUser.admin = req.body.admin;
        }
        
        // Dùng await thay cho callback để tránh crash app
        const user = await User.register(newUser, req.body.password);
        
        passport.authenticate('local', {session: false})(req, res, () => {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.json({success: true, status: 'Registration Successful!'});
        });
    } catch (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.json({err: err.message || err});
    }
});

// POST /login
router.post('/login', passport.authenticate('local', {session: false}), (req, res) => {
    const token = authenticate.getToken({_id: req.user._id});
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.json({
        success: true, 
        token: token, 
        user: {
            username: req.user.username,
            admin: req.user.admin
        },
        status: 'You are successfully logged in!'
    });
});

// GET /logout
router.get('/logout', (req, res, next) => {
    if (req.session) {
        req.session.destroy();
        res.clearCookie('session-id');
        res.redirect('/');
    } else {
        const err = new Error('You are not logged in!');
        err.status = 403;
        next(err);
    }
});

module.exports = router;
