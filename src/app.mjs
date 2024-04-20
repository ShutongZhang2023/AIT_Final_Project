import './config.mjs';
import './db.mjs';
import express from 'express'
import path from 'path'
import url from 'url'
import { v4 } from 'uuid';
import mongoose from 'mongoose';
import session from 'express-session';

await mongoose.connect(process.env.DSN)

//create express
const app = express()
const baseURL = process.env.BASE_URL;

//use express-session
app.use(session({
    secret: 'your_secret_key',  
    resave: false,              
    saveUninitialized: false,  
    cookie: {
        secure: 'auto',
        maxAge: 3600000
    }
}));

function ensureAuthenticated(req, res, next) {
    if (req.session && req.session.user) {
        next();
    } else {
        res.redirect(`${baseURL}/login.html`);
    }
}

//serve static file
const __dirname = path.dirname(url.fileURLToPath(import.meta.url))
app.use(express.static(path.join(__dirname, 'public')))

// add api routes to /api
import apiRoutes from './routes/apiRoutes.mjs'
app.use('/api', apiRoutes)

// app.get('/login.html', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public/login.html'));
// });

// app.get('/following-add.html', ensureAuthenticated, (req, res) => {
//     res.sendFile(path.join(__dirname, 'public/following-add.html'));
// });

//listen
const PORT = process.env.PORT || 23189;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

