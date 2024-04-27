const path = require('path');
const ESLintPlugin = require('eslint-webpack-plugin');


module.exports = {
    mode: 'development',
    entry: {
        'login': './src/public/login.js',
        'following': './src/private/following.js',
        'forum': './src/private/forum.js',
        'followingList': './src/private/followingList.js',
        'eachForum': './src/private/eachForum.js'
    },
    output: {
        filename: '[name].bundle.js',
        path: path.resolve(__dirname, 'dist')
    },
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            }
        ]
    },
    watch: true,
    plugins: [
        new ESLintPlugin({
            fix: true,
            extensions: ['js', 'mjs'],
            exclude: 'node_modules'
        })
    ]
}