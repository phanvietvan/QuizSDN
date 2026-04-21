const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');

const app = express();
const port = 5000;

// Step 3: Configuring Handlebars as the main view engine
app.engine('hbs', engine({
    extname: 'hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Step 4: Import Routes
const quizRoutes = require('./routes/quiz');
const questionRoutes = require('./routes/question');

app.use('/quizzes', quizRoutes);
app.use('/questions', questionRoutes);

// Main Page (Home)
app.get('/', (req, res) => {
    res.render('index.ejs', { layout: false });
});

app.listen(port, () => {
    console.log(`Assignment 2 running at http://localhost:${port}`);
});
