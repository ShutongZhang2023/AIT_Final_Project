import { Router } from 'express'
import { User, Anime, Comment } from '../db.mjs'
import express from 'express'
import mongoose from 'mongoose';

// const User = mongoose.model('User', UserSchema);
// const Anime = mongoose.model('Anime', AnimeSchema);
// const Comment = mongoose.model('Comment', CommentSchema);

const router = new Router()

router.use(express.json())

router.post('/addAnime', async (req, res) => {
    const { name, startingTime, day, episodesNum } = req.body
    try {
        const anime = new Anime({ name, startingTime, day, episodesNum })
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
            episodesNum: anime.episodesNum
        };
    });
    res.json(results);
})

export default router