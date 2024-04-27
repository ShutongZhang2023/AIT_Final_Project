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
const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 23189;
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

//serve static file
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'assets')));
app.use(express.static(path.join(__dirname, '..', 'dist')));

function ensureAuthenticated(req, res, next) {
    if (req.path === '/login.html') {
        return next();
    }
    if (req.session && req.session.user) {
        return next();
    } else {
        res.redirect(`${baseURL}/login.html`);
    }
}


app.use('/private', ensureAuthenticated, express.static(path.join(__dirname, 'private')));

// add api routes to /api
import apiRoutes from './routes/apiRoutes.mjs'
app.use('/api', apiRoutes)

//listen
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

