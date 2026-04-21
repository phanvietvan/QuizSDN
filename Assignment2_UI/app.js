const express = require('express');
const { engine } = require('express-handlebars');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');

const app = express();
const port = 4000;

// Set up Handlebars
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Configure EJS as an alternative engine
app.engine('ejs', require('ejs').renderFile);

// Routes
const quizRoutes = require('./routes/quizRoutes');
const questionRoutes = require('./routes/questionRoutes');

app.use('/quizzes', quizRoutes);
app.use('/questions', questionRoutes);

app.get('/', (req, res) => {
    res.render('index', { title: 'Question Bank Management' });
});

app.get('/login', (req, res) => {
    res.render('login', { layout: false });
});

app.listen(port, () => {
    console.log(`UI Server running at http://localhost:${port}`);
});
