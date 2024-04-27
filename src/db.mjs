// db.mjs
import mongoose from 'mongoose';

mongoose.connect(process.env.DSN);

const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
    animes: [{ type: mongoose.Types.ObjectId, ref: 'Anime' }]
})

const AnimeSchema = new mongoose.Schema({
    name: String,
    startingTime: { type: Date },
    day: String,
    episodesNum: Number,
    comments: [{ type: mongoose.Types.ObjectId, ref: 'Comment' }],
    imageUrl: { type: String }
})

const CommentSchema = new mongoose.Schema({
    user: String,
    anime: { type: mongoose.Types.ObjectId, ref: 'Anime' },
    content: String
})

const User = mongoose.model('User', UserSchema);
const Anime = mongoose.model('Anime', AnimeSchema);
const Comment = mongoose.model('Comment', CommentSchema);

export { User, Anime, Comment };