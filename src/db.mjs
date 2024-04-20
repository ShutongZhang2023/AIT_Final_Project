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
    user: { type: mongoose.Types.ObjectId, ref: 'User' },
    anime: { type: mongoose.Types.ObjectId, ref: 'Anime' },
    createdAt: { type: Date, default: () => Date.now() },
    rate: Number,
    content: String
})

const User = mongoose.model('User', UserSchema);
const Anime = mongoose.model('Anime', AnimeSchema);
const Comment = mongoose.model('Comment', CommentSchema);

export { User, Anime, Comment };