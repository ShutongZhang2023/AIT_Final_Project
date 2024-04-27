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
            res.status(200).json({ message: "USER REGISTERED", redirectUrl: `${baseURL}/private/following-add.html` });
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
        res.status(200).json({ message: "USER REGISTERED", redirectUrl: `${baseURL}/private/following-add.html` });
    }
});

router.post('/addAnime', async (req, res) => {
    const { name, startingTime, day, episodesNum, imageUrl } = req.body
    try {
        const anime = new Anime({ name, startingTime, day, episodesNum, imageUrl });
        const savedAnime = await anime.save();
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
            id: anime._id.toString(),
            name: anime.name,
            startingTime: anime.startingTime,
            day: anime.day,
            episodesNum: anime.episodesNum,
            imageUrl: anime.imageUrl
        };
    });
    res.json(results);
})

//按下add的时候，向数据库的用户数据加入这个id
router.post('/addAnimeToUser', async (req, res) => {
    const { id } = req.body;
    try {
        const user = await User.findOne({ username: req.session.user.username });
        const anime = await Anime.findById(id);
        if (!user.animes.includes(anime._id)) {
            user.animes.push(anime._id);
            const savedUser = await user.save();
            res.json({ error: null, data: "saved" });
        } else {
            res.json({ error: null, data: "already" });
        }
    } catch (e) {
        console.log(e);
        res.json({ error: 'could not save', data: null });
    }
})

//发送用户数据，以便渲染following list
router.get('/getUserInfo', async (req, res) => {
    try{
        const userWithAnimes = await User.findOne({ username: req.session.user.username }).populate('animes').exec();
        const animeList = userWithAnimes.animes.map(anime => {
            return {
                id: anime._id,
                name: anime.name,
                startingTime: anime.startingTime,
                day: anime.day,
                episodesNum: anime.episodesNum,
                imageUrl: anime.imageUrl
            };
        });
        res.json({ error: null, data: animeList });
    } catch(e){
        console.log(e);
        res.json({ error: 'Error', data: null });
    }
})

//when "delete" clicked
router.post('/deleteAnime', async (req, res) => {
    const { id } = req.body
    try {
        const userWithAnimes = await User.findOne({ username: req.session.user.username });
        const updatedAnimeList = userWithAnimes.animes.filter(animeId => animeId.toString() !== id);
        userWithAnimes.animes = updatedAnimeList;
        await userWithAnimes.save();
        res.json({ error: null, data: 'Anime removed successfully.' });
    } catch (e) {
        console.error('Failed to delete anime');
        res.json({ error: e, message: 'Error' });
    }
})

//渲染each forum
router.get('/anime/:id', async (req, res) => {
    try {
        const animeId = req.params.id;
        const anime = await Anime.findById(animeId).populate('comments').exec();
        const commentList = anime.comments.map(comment => {
            return {
                user: comment.user,
                content: comment.content
            };
        });
        // Simplify the data to be returned
        const animeDetails = {
            name: anime.name,
            comments: commentList
        };

        res.json({error: null, data: animeDetails});
    } catch (e) {
        console.log(e);
        res.json({ error: 'Server error', data: null});
    }
});

//add comment
//渲染each forum
router.post('/addComment', async (req, res) => {
    const { id, comment } = req.body;
    try {
        const newComment = new Comment({
            user: req.session.user.username,
            anime: id,
            content: comment
        });
        const savedComment = await newComment.save();
        const anime = await Anime.findById(id);
        anime.comments.push(savedComment._id);
        await anime.save();
        res.json({ error: null, data: 'Comment added successfully' });
    } catch (e) {
        console.log(e);
        res.json({ error: 'Server error', data: null });
    }
});

export default router