import './config.mjs';
import './db.mjs';
import express from 'express'
import path from 'path'
import url from 'url'
import { v4 } from 'uuid';
import mongoose from 'mongoose';
await mongoose.connect(process.env.DSN)

//create express
const app = express()

//serve static file
const __dirname = path.dirname(url.fileURLToPath(import.meta.url))
app.use(express.static(path.join(__dirname, 'public')))

// add api routes to /api
import apiRoutes from './routes/apiRoutes.mjs'
app.use('/api', apiRoutes)

//listen
const PORT = process.env.PORT || 23189;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
