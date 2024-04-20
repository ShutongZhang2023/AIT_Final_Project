import { Router } from 'express'
import { User, Anime, Comment } from '../db.mjs'
import express from 'express'
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const baseURL = process.env.BASE_URL;
const router = new Router()

router.use(express.json())

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username: username });
    console.log(user);
    if (!user) {
        return res.json({ message: 'User not found.' });
    } else {
        const hash = user.password;
        if (bcrypt.compareSync(password, hash)) {
            //sucuess
            req.session.user = { username: user.username };
            res.status(200).json({ message: "USER REGISTERED", redirectUrl: `${baseURL}/following-add.html` });
        } else {
            return res.json({ message: 'Wrong password.' });
        }
    }
});

router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const findUser = await User.findOne({ username: username });
    if (findUser) {
        return res.json({ message: "Username Already Exists" });
    } else {
        const salt = bcrypt.genSaltSync(10);
        let hash = bcrypt.hashSync(password, salt);
        const newUser = new User({ username, password: hash });
        const saveUser = await newUser.save();
        req.session.user = { username: username };
        res.status(200).json({ message: "USER REGISTERED", redirectUrl: `${baseURL}/following-add.html` });
    }
});

router.post('/addAnime', async (req, res) => {
    const { name, startingTime, day, episodesNum, imageUrl } = req.body
    try {
        const anime = new Anime({ name, startingTime, day, episodesNum, imageUrl })
        const savedAnime = await anime.save()
        res.json({ error: null, data: savedAnime })
    } catch (e) {
        console.log(e)
        res.json({ error: 'could not save', data: null })
    }
})

router.get('/addAnime', async (req, res) => {
    let q = {}
    const animes = await Anime.find(q)
    const results = animes.map(anime => {
        return {
            name: anime.name,
            startingTime: anime.startingTime,
            day: anime.day,
            episodesNum: anime.episodesNum,
            imageUrl: anime.imageUrl
        };
    });
    res.json(results);
})

export default router