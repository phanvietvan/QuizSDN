const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/User');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const jwt = require('jsonwebtoken'); // used to create, sign, and verify tokens
const Question = require('./models/Question');

require('dotenv').config();

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

exports.getToken = function(user) {
    return jwt.sign(user, process.env.SECRET_KEY, 
        {expiresIn: 3600});
};

const opts = {};
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = process.env.SECRET_KEY;

exports.jwtPassport = passport.use(new JwtStrategy(opts,
    async (jwt_payload, done) => {
        try {
            const user = await User.findOne({_id: jwt_payload._id});
            if (user) {
                return done(null, user);
            } else {
                return done(null, false);
            }
        } catch (err) {
            return done(err, false);
        }
    }));

exports.verifyUser = (req, res, next) => {
    passport.authenticate('jwt', { session: false }, (err, user, info) => {
        if (err || !user) {
            return res.status(401).json({ 
                success: false, 
                message: info ? info.message : 'Unauthorized' 
            });
        }
        req.user = user;
        next();
    })(req, res, next);
};

exports.verifyAdmin = (req, res, next) => {
    if (req.user.admin) {
        return next();
    } else {
        const err = new Error('You are not authorized to perform this operation!');
        err.status = 403;
        return next(err);
    }
};

exports.verifyAuthor = async (req, res, next) => {
    try {
        const questionId = req.params.id || req.params.questionId;
        const question = await Question.findById(questionId);
        
        if (!question) {
            const err = new Error('Question not found');
            err.status = 404;
            return next(err);
        }

        // CHỈ cho phép Tác giả (không bao gồm đặc quyền Admin ở đây)
        if (question.author && question.author.equals(req.user._id)) {
            next();
        } else {
            const err = new Error('Action Denied: You are not the author of this question!');
            err.status = 403;
            next(err);
        }
    } catch (err) {
        next(err);
    }
};
