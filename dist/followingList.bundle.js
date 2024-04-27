/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/private/followingList.js":
/*!**************************************!*\
  !*** ./src/private/followingList.js ***!
  \**************************************/
/***/ (() => {

eval("async function handleDelete() {\r\n    const thisParent = this.parentNode;\r\n    const bigParent = thisParent.parentNode;\r\n    const animeId = thisParent.parentNode.id;\r\n    const animeData = {\r\n        id: animeId\r\n    };\r\n\r\n    const options = {\r\n        method: 'POST',\r\n        headers: {\r\n            'Content-Type': 'application/json'\r\n        },\r\n        body: JSON.stringify(animeData)\r\n    };\r\n\r\n    const res = await fetch('/api/deleteAnime', options);\r\n    const result = await res.json();\r\n    if (result.error) {\r\n        console.log(\"Failed to delete\");\r\n    } else {\r\n        bigParent.style.display = \"none\";\r\n    }\r\n}\r\n\r\nasync function main() {\r\n    //loading data\r\n    const res = await fetch('/api/getUserInfo');\r\n    const animes = await res.json();\r\n    if (animes.data){\r\n        const divs = animes.data.map(m => {\r\n            const animeBlock = document.createElement('div');\r\n            animeBlock.className = \"eachAnime\";\r\n            animeBlock.id = m.id;\r\n\r\n            const title = document.createElement('div');\r\n            title.classList.add('centered', 'mt-2', 'mb-2');\r\n            const h4 = document.createElement('h5');\r\n            h4.textContent = `${m.name}`;\r\n            title.appendChild(h4);\r\n            animeBlock.appendChild(title);\r\n\r\n            const imageBlock = document.createElement('div');\r\n            imageBlock.classList.add('centered');\r\n            const image = document.createElement('img');\r\n            if (m.imageUrl) {\r\n                image.src = `${m.imageUrl}`;\r\n            } else {\r\n                image.src = \"../images/notfind.png\";\r\n            }\r\n            image.alt = 'No image';\r\n            image.className = \"anime-image\";\r\n            imageBlock.appendChild(image);\r\n            animeBlock.appendChild(imageBlock);\r\n\r\n            const begin = document.createElement('div');\r\n            begin.className = \"m-2\";\r\n            const date = m.startingTime.split('T')[0];\r\n            begin.textContent = `Beginning date: ${date}`;\r\n            animeBlock.appendChild(begin);\r\n\r\n            const Update = document.createElement('div');\r\n            Update.textContent = `Update time: ${m.day}`;\r\n            Update.className = \"m-2\";\r\n            animeBlock.appendChild(Update);\r\n\r\n            const episodes = document.createElement('div');\r\n            episodes.className = \"m-2\";\r\n            episodes.textContent = `Total episodes: ${m.episodesNum}`;\r\n            animeBlock.appendChild(episodes);\r\n\r\n            const btnFroumBlock = document.createElement('div');\r\n            btnFroumBlock.classList.add('centered', 'mt-2', 'mb-2');\r\n            const froumBtn = document.createElement('button');\r\n            froumBtn.className = \"btn\";\r\n            const froum = document.createTextNode(\"Go to Forum\");\r\n            froumBtn.appendChild(froum);\r\n            btnFroumBlock.appendChild(froumBtn);\r\n            animeBlock.appendChild(btnFroumBlock);\r\n\r\n            const btnDeleteBlock = document.createElement('div');\r\n            btnDeleteBlock.classList.add('centered', 'mt-2', 'mb-2');\r\n            const deleteBtn = document.createElement('button');\r\n            deleteBtn.className = \"btn\";\r\n            const deleteContent = document.createTextNode(\"Delete\");\r\n            deleteBtn.appendChild(deleteContent);\r\n            deleteBtn.addEventListener('click', handleDelete);\r\n            btnDeleteBlock.appendChild(deleteBtn);\r\n            animeBlock.appendChild(btnDeleteBlock);\r\n\r\n            return animeBlock;\r\n        });\r\n        const allAnime = document.querySelector(\".animeBlock\");\r\n        divs.forEach(div => {\r\n            allAnime.appendChild(div);\r\n        });\r\n    } else {\r\n        console.log(animes.error);\r\n    }\r\n\r\n    //跳转\r\n    const toFollowing = document.querySelector(\"#followingList\");\r\n    const toForum = document.querySelector(\"#Forum\");\r\n    const toAddForm = document.querySelector(\"#toAddForm\");\r\n\r\n    toFollowing.addEventListener('click', function () {\r\n        window.location.href = 'following.html';\r\n    });\r\n\r\n    toForum.addEventListener('click', function () {\r\n        window.location.href = 'forum.html';\r\n    });\r\n\r\n    toAddForm.addEventListener('click', function () {\r\n        window.location.href = 'following-add.html';\r\n    });\r\n}\r\n\r\ndocument.addEventListener('DOMContentLoaded', main);\n\n//# sourceURL=webpack://final-project-shutongzhang2023/./src/private/followingList.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/private/followingList.js"]();
/******/ 	
/******/ })()
;